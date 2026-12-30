import { useEffect, useRef, useState } from "react";
import { useMediaQuery, usePlayhead } from "../lib/hooks.ts";
import { NodeIcon } from "./NodeIcon.tsx";

const WAIT_S = 1.03;
const LOCKED_S = 3;
const EXPLAINED_S = 4;
const LOCK_PANEL_S = 4.6;

function lockStatus(time: number): string {
	if (time < WAIT_S) return "being written";
	return time < LOCKED_S ? "feeds checking" : "locked";
}

const share = (time: number, from: number, to: number) =>
	Math.min(1, Math.max(0, (time - from) / (to - from)));

function LockFirstPanel() {
	const { ref, time, replay } = usePlayhead<HTMLDivElement>(LOCK_PANEL_S);
	return (
		<div className="frag" ref={ref}>
			<div className="lock-head" data-locked={time >= LOCKED_S ? "" : undefined}>
				<span className="lock-icon">
					<NodeIcon id="lock" />
				</span>
				<div>
					<p className="vault-file">invoice_2026.pdf.exe</p>
					<p className="vault-meta">{lockStatus(time)}</p>
				</div>
				<span className="lock-clock" aria-hidden="true">
					{Math.min(time, LOCKED_S).toFixed(2)} s
				</span>
			</div>
			<div className="split-bar" aria-hidden="true">
				<span style={{ flexGrow: WAIT_S }}>
					<i style={{ scale: `${share(time, 0, WAIT_S)} 1` }} />
				</span>
				<span style={{ flexGrow: LOCKED_S - WAIT_S }}>
					<i style={{ scale: `${share(time, WAIT_S, LOCKED_S)} 1` }} />
				</span>
			</div>
			<dl className="split-key">
				<div style={{ flexGrow: WAIT_S }}>
					<dt>1.03 s</dt>
					<dd>Agent waits for the file to finish writing, then sends its hash</dd>
				</div>
				<div style={{ flexGrow: LOCKED_S - WAIT_S }}>
					<dt>1.97 s</dt>
					<dd>Feeds answer, the command goes out, the file is locked</dd>
				</div>
			</dl>
			<div className="note" data-pending={time < EXPLAINED_S ? "" : undefined}>
				<p className="note-title">Then the explanation arrives</p>
				<p>
					The PDF name hides an executable. 64 of 71 engines call it malicious. Technique{" "}
					<code>T1036.007</code>, double file extension.
				</p>
			</div>
			<button type="button" className="text-button" onClick={replay}>
				Play it again
			</button>
		</div>
	);
}

type Answer = "quarantine" | "ignore" | null;

function AskPanel({ answer, onAnswer }: { answer: Answer; onAnswer: (answer: Answer) => void }) {
	const reply = useRef<HTMLDivElement>(null);
	function choose(next: Answer) {
		onAnswer(next);
		reply.current?.focus();
	}
	return (
		<div className="frag chat">
			<p className="chat-from">str8 bot</p>
			<div className="chat-bubble">
				<p>
					<b>Needs your review</b>
				</p>
				<p>
					<code>backup-helper.exe</code> on <b>ws-ops-04</b>
				</p>
				<p>No feed has seen this hash. It arrived in Downloads two minutes ago.</p>
			</div>
			<div ref={reply} tabIndex={-1} role="status">
				{answer !== null && (
					<div className="chat-answer">
						<p>
							{answer === "quarantine"
								? "Quarantined on ws-ops-04. Alert marked contained."
								: "Ignored. File left in place."}
						</p>
						<button type="button" className="text-button" onClick={() => choose(null)}>
							Ask me again
						</button>
					</div>
				)}
			</div>
			{answer === null && (
				<div className="chat-actions">
					<button type="button" onClick={() => choose("quarantine")}>
						Quarantine
					</button>
					<button type="button" onClick={() => choose("ignore")}>
						Ignore
					</button>
				</div>
			)}
		</div>
	);
}

const VAULT = [
	{ file: "payroll_update.ps1", host: "ws-hr-02" },
	{ file: "invoice_2026.pdf.exe", host: "ws-finance-01" },
	{ file: "sync.lnk", host: "ws-ops-04" },
] as const;

function VaultPanel({
	restored,
	onChange,
}: {
	restored: readonly string[];
	onChange: (restored: readonly string[]) => void;
}) {
	return (
		<div className="frag vault">
			<p className="vault-title">Quarantine Vault</p>
			<ul>
				{VAULT.map(({ file, host }) => {
					const isBack = restored.includes(file);
					return (
						<li key={file} data-back={isBack ? "" : undefined}>
							<div>
								<p className="vault-file">{file}</p>
								<p className="vault-meta">
									{host}, {isBack ? "back in its folder" : "chmod 0000"}
								</p>
							</div>
							<button
								type="button"
								className="btn btn-plain btn-small"
								onClick={() =>
									onChange(isBack ? restored.filter((name) => name !== file) : [...restored, file])
								}
							>
								{isBack ? "Lock again" : "Restore"}
							</button>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

interface ControlStep {
	id: "sure" | "unsure" | "wrong";
	title: string;
	body: string;
}

const STEPS: readonly ControlStep[] = [
	{
		id: "sure",
		title: "Sure? It locks the file.",
		body: "When the feeds agree a file is malware, quarantine runs at once. The AI writes its explanation after the file is locked, so your response never waits for a model.",
	},
	{
		id: "unsure",
		title: "Not sure? It asks.",
		body: "Unknown executables go to you in Telegram or the web console, with the context already gathered. If nobody answers in time, the alert escalates.",
	},
	{
		id: "wrong",
		title: "Wrong call? Undo it.",
		body: "Quarantine moves and locks a file, it never deletes one. Restore puts it back where it was, and blocked domains can be unblocked the same way.",
	},
];

export function ControlSteps() {
	const wide = useMediaQuery("(min-width: 1000px)");
	const [active, setActive] = useState(0);
	const items = useRef<(HTMLLIElement | null)[]>([]);
	// Held here so a choice survives scrolling to another step and back.
	const [answer, setAnswer] = useState<Answer>(null);
	const [restored, setRestored] = useState<readonly string[]>([]);

	function panelFor(id: ControlStep["id"] | undefined) {
		if (id === "unsure") return <AskPanel answer={answer} onAnswer={setAnswer} />;
		if (id === "wrong") return <VaultPanel restored={restored} onChange={setRestored} />;
		return <LockFirstPanel />;
	}

	useEffect(() => {
		if (!wide) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
				}
			},
			{ rootMargin: "-50% 0px -50% 0px" },
		);
		for (const el of items.current) if (el) observer.observe(el);
		return () => observer.disconnect();
	}, [wide]);

	return (
		<section id="control" className="wrap control" aria-labelledby="control-title">
			<div className="control-rail">
				<h2 id="control-title" className="title">
					It acts on its own. You decide how far.
				</h2>
				<ol>
					{STEPS.map((step, i) => (
						<li
							key={step.id}
							data-index={i}
							data-active={!wide || i === active ? "" : undefined}
							ref={(el) => {
								items.current[i] = el;
							}}
						>
							<h3>
								{wide ? (
									<button
										type="button"
										aria-pressed={i === active}
										aria-controls="control-panel"
										onClick={() => items.current[i]?.scrollIntoView({ block: "center" })}
									>
										{step.title}
									</button>
								) : (
									step.title
								)}
							</h3>
							<p>{step.body}</p>
							{!wide && <div className="stage">{panelFor(step.id)}</div>}
						</li>
					))}
				</ol>
			</div>
			{wide && (
				<div
					className="control-stage"
					id="control-panel"
					role="region"
					aria-label="Example for the selected step"
				>
					<div className="stage" key={active}>
						{panelFor(STEPS[active]?.id)}
					</div>
				</div>
			)}
		</section>
	);
}
