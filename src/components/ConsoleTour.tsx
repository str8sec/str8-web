import { type KeyboardEvent, useRef, useState } from "react";
import { CONSOLE_VIEWS } from "../data/content.ts";

export function ConsoleTour() {
	const [index, setIndex] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const view = CONSOLE_VIEWS[index] ?? CONSOLE_VIEWS[0];
	if (!view) return null;

	function onKeyDown(event: KeyboardEvent) {
		const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
		if (!step) return;
		event.preventDefault();
		const next = (index + step + CONSOLE_VIEWS.length) % CONSOLE_VIEWS.length;
		setIndex(next);
		tabs.current[next]?.focus();
	}

	return (
		<section id="console" className="wrap" aria-labelledby="console-title">
			<div className="tour">
				<div className="tour-tabs" role="tablist" aria-label="Console views" onKeyDown={onKeyDown}>
					{CONSOLE_VIEWS.map((item, i) => (
						<button
							key={item.id}
							ref={(el) => {
								tabs.current[i] = el;
							}}
							type="button"
							role="tab"
							id={`tab-${item.id}`}
							aria-selected={i === index}
							aria-controls="console-panel"
							tabIndex={i === index ? 0 : -1}
							onClick={() => setIndex(i)}
						>
							{item.tab}
						</button>
					))}
				</div>
				<div
					id="console-panel"
					role="tabpanel"
					aria-labelledby={`tab-${view.id}`}
					className="tour-panel"
				>
					<div className="tour-copy">
						<h2 id="console-title">{view.title}</h2>
						<p>{view.body}</p>
					</div>
					<div className="tour-shot">
						<img
							key={view.id}
							src={view.image}
							alt={view.alt}
							width={1800}
							height={1125}
							loading="lazy"
						/>
					</div>
					{/* Decorative: it repeats part of the screen described above. */}
					<img
						key={`zoom-${view.id}`}
						className="tour-zoom"
						src={view.zoom.src}
						alt=""
						width={view.zoom.width}
						height={view.zoom.height}
						loading="lazy"
					/>
				</div>
			</div>
		</section>
	);
}
