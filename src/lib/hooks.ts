import {
	type MouseEvent,
	type PointerEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { SAMPLES, type Decision, type SampleId } from "./playbook.ts";

export function useMediaQuery(query: string): boolean {
	const subscribe = useCallback(
		(notify: () => void) => {
			const list = window.matchMedia(query);
			list.addEventListener("change", notify);
			return () => list.removeEventListener("change", notify);
		},
		[query],
	);
	// The prerendered HTML has no screen, so it always gets the narrow layout.
	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false,
	);
}

const AUTOPLAY_DELAY_MS = 700;

/** Counts real seconds from 0 to `duration`, one update per frame. */
function runClock(frame: { current: number }, duration: number, onTime: (time: number) => void) {
	const startedAt = performance.now();
	const tick = (now: number) => {
		const next = Math.min(duration, Math.max(0, (now - startedAt) / 1000));
		onTime(next);
		if (next < duration) frame.current = requestAnimationFrame(tick);
	};
	onTime(0);
	frame.current = requestAnimationFrame(tick);
}

/** Plays one sample from 0 to its duration, then holds the finished state. */
export function usePlaybookRun(initial: SampleId) {
	const [sampleId, setSampleId] = useState<SampleId>(initial);
	const [time, setTime] = useState(0);
	const [decision, setDecision] = useState<Decision>("none");
	const frame = useRef(0);
	const autoplay = useRef(0);

	const play = useCallback((id: SampleId) => {
		// A click during the opening delay must win over the autoplay.
		window.clearTimeout(autoplay.current);
		cancelAnimationFrame(frame.current);
		setSampleId(id);
		setDecision("none");
		const { duration } = SAMPLES[id];
		// Read at play time, so changing the setting never restarts a run by itself.
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setTime(duration);
			return;
		}
		runClock(frame, duration, setTime);
	}, []);

	useEffect(() => {
		autoplay.current = window.setTimeout(() => play(initial), AUTOPLAY_DELAY_MS);
		return () => {
			window.clearTimeout(autoplay.current);
			cancelAnimationFrame(frame.current);
		};
	}, [initial, play]);

	return { sampleId, time, decision, play, decide: setDecision };
}

const COPIED_MS = 1800;

export function useCopy() {
	const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
	const timer = useRef(0);
	useEffect(() => () => window.clearTimeout(timer.current), []);

	async function copy(text: string) {
		window.clearTimeout(timer.current);
		try {
			await navigator.clipboard.writeText(text);
			setStatus("copied");
		} catch {
			setStatus("failed");
		}
		timer.current = window.setTimeout(() => setStatus("idle"), COPIED_MS);
	}
	return { status, copy };
}

/** Real-time clock that starts once `ref` is on screen. Reduced motion shows the final frame. */
export function usePlayhead<T extends HTMLElement>(duration: number) {
	const ref = useRef<T>(null);
	const frame = useRef(0);
	const [time, setTime] = useState(0);

	const replay = useCallback(() => {
		cancelAnimationFrame(frame.current);
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setTime(duration);
			return;
		}
		runClock(frame, duration, setTime);
	}, [duration]);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				observer.disconnect();
				replay();
			},
			{ threshold: 0.6 },
		);
		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame.current);
		};
	}, [replay]);

	return { ref, time, replay, done: time >= duration };
}

const DRAG_START_PX = 6;

interface DragState<Id> {
	id: Id;
	x: number;
	y: number;
	over: boolean;
}

/**
 * Mouse drag from a button to `targetSelector`. Pointer events, because Firefox never starts a
 * native drag on a <button>. Touch keeps scrolling the page and uses a plain tap instead.
 */
export function useDragOnto<Id>(targetSelector: string, onDrop: (id: Id) => void) {
	const [drag, setDrag] = useState<DragState<Id> | null>(null);
	const origin = useRef<{ x: number; y: number } | null>(null);
	const moved = useRef(false);

	const isOver = (event: PointerEvent) =>
		Boolean(document.elementFromPoint(event.clientX, event.clientY)?.closest(targetSelector));

	const cancel = () => {
		origin.current = null;
		setDrag(null);
	};

	const dragProps = (id: Id) => ({
		onPointerDown: (event: PointerEvent<HTMLElement>) => {
			moved.current = false;
			if (event.pointerType === "touch" || event.button !== 0) return;
			origin.current = { x: event.clientX, y: event.clientY };
			event.currentTarget.setPointerCapture(event.pointerId);
		},
		onPointerMove: (event: PointerEvent<HTMLElement>) => {
			if (!origin.current) return;
			const { clientX: x, clientY: y } = event;
			const distance = Math.hypot(x - origin.current.x, y - origin.current.y);
			if (!moved.current && distance < DRAG_START_PX) return;
			moved.current = true;
			setDrag({ id, x, y, over: isOver(event) });
		},
		onPointerUp: (event: PointerEvent<HTMLElement>) => {
			if (origin.current && moved.current && isOver(event)) onDrop(id);
			cancel();
		},
		onPointerCancel: cancel,
		onClick: (event: MouseEvent<HTMLElement>) => {
			// Some browsers also fire a click when a drag ends; that one is not a choice.
			// Keyboard clicks have detail 0 and always count.
			if (!moved.current || event.detail === 0) onDrop(id);
			moved.current = false;
		},
	});

	return { drag, dragProps };
}
