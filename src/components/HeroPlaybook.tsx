import { type DragEvent, useRef, useState } from "react";
import { useDragOnto, useMediaQuery, usePlaybookRun } from "../lib/hooks.ts";
import { SAMPLES, type Decision, type Sample, type SampleId } from "../lib/playbook.ts";
import { PlaybookGraph } from "./PlaybookGraph.tsx";

const SAMPLE_ORDER: readonly SampleId[] = ["invoice", "helper", "photo"];

function clockCaption(sample: Sample, settled: boolean): string {
	if (!settled) return "since the file landed";
	if (sample.id === "invoice") return "from landing to locked";
	if (sample.id === "helper") return "to put it in your queue";
	return "to log it and move on";
}

function Outcome({
	sample,
	time,
	decision,
	onDecide,
}: {
	sample: Sample;
	time: number;
	decision: Decision;
	onDecide: (decision: Decision) => void;
}) {
	if (time < sample.settledAt) return <p>Checking {sample.file}</p>;
	if (sample.id === "photo") {
		return <p>Known clean, so nobody gets pinged.</p>;
	}
	if (sample.id === "invoice") {
		return (
			<p>
				64 of 71 engines flagged it, so it was locked. The AI explains it afterwards and never holds
				up the lock. <a href="#measured">See all 30 timed runs</a>
			</p>
		);
	}
	if (decision === "locked") return <p>Quarantined on your say. Restoring it takes one click.</p>;
	if (decision === "ignored") return <p>Left alone. Your decision is in the audit log.</p>;
	return (
		<>
			<p>No feed knows this file, so str8 won’t guess. Your call.</p>
			{time >= sample.duration && (
				<div className="outcome-actions">
					<button
						type="button"
						className="btn btn-primary btn-small"
						onClick={() => onDecide("locked")}
					>
						Quarantine
					</button>
					<button
						type="button"
						className="btn btn-plain btn-small"
						onClick={() => onDecide("ignored")}
					>
						Ignore
					</button>
				</div>
			)}
		</>
	);
}

export function HeroPlaybook() {
	const wide = useMediaQuery("(min-width: 1000px)");
	const { sampleId, time, decision, play, decide } = usePlaybookRun("invoice");
	const sample = SAMPLES[sampleId];
	const settled = time >= sample.settledAt;
	const outcome = useRef<HTMLDivElement>(null);
	const [ownFile, setOwnFile] = useState(false);
	const { drag, dragProps } = useDragOnto<SampleId>(".run-target", (id) => {
		setOwnFile(false);
		play(id);
	});
	const locked = settled && (sampleId === "invoice" || decision === "locked");

	// Without this, a real file dropped here would navigate the tab away to that file.
	function onFileDrop(event: DragEvent) {
		event.preventDefault();
		setOwnFile(event.dataTransfer.files.length > 0);
	}

	return (
		<div
			className="run"
			data-layout={wide ? "wide" : "tall"}
			data-locked={locked ? "" : undefined}
			data-drag={drag ? (drag.over ? "over" : "away") : undefined}
			onDragOver={(event) => event.preventDefault()}
			onDrop={onFileDrop}
		>
			<div className="run-clock">
				<span className="run-seconds">{Math.min(time, sample.settledAt).toFixed(2)}</span>
				<span className="run-unit">s</span>
				<p>{clockCaption(sample, settled)}</p>
			</div>

			<div className="run-target">
				<PlaybookGraph
					sample={sample}
					time={time}
					decision={decision}
					layout={wide ? "wide" : "tall"}
				/>
			</div>

			<fieldset className="run-files">
				<legend>
					{wide ? "Drag a file onto soar-agent, or click" : "Send a file to the agent"}
				</legend>
				{SAMPLE_ORDER.map((id) => (
					<button
						key={id}
						type="button"
						className="file-chip"
						aria-pressed={id === sampleId}
						data-dragging={drag?.id === id ? "" : undefined}
						{...dragProps(id)}
					>
						<span className="file-name">{SAMPLES[id].file}</span>
						<span className="file-hint">{SAMPLES[id].hint}</span>
					</button>
				))}
			</fieldset>

			<div className="run-outcome" aria-live="polite" ref={outcome} tabIndex={-1}>
				{ownFile ? (
					<p>
						This run only plays the three samples. <a href="#lab">Test your own file here</a>
					</p>
				) : (
					<Outcome
						sample={sample}
						time={time}
						decision={decision}
						onDecide={(choice) => {
							decide(choice);
							outcome.current?.focus();
						}}
					/>
				)}
			</div>

			{drag && (
				<div className="drag-ghost" style={{ left: drag.x, top: drag.y }} aria-hidden="true">
					{SAMPLES[drag.id].file}
				</div>
			)}
		</div>
	);
}
