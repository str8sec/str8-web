import { type CSSProperties, useState } from "react";
import { CONTAINMENT_RUNS, LINKS } from "../data/content.ts";
import { usePlayhead } from "../lib/hooks.ts";

const AXIS_MAX_S = 5;
const BIN_S = 0.25;
const MEAN_S = 3;
const REPLAY_S = Math.max(...CONTAINMENT_RUNS) + 0.3;

interface Dot {
	run: number;
	seconds: number;
	bin: number;
	level: number;
}

const DOTS: readonly Dot[] = CONTAINMENT_RUNS.map((seconds, i) => {
	const bin = Math.floor(seconds / BIN_S);
	const level = CONTAINMENT_RUNS.slice(0, i).filter((s) => Math.floor(s / BIN_S) === bin).length;
	return { run: i + 1, seconds, bin, level };
});

const OUTCOMES = [
	{ id: "locked", count: 25, label: "marked for automatic locking" },
	{ id: "review", count: 2, label: "sent to an analyst" },
	{ id: "missed", count: 3, label: "missed" },
] as const;

const OUTCOME_CELLS = OUTCOMES.flatMap(({ id, count }) =>
	Array.from({ length: count }, (_, i) => ({ id, key: `${id}-${i}` })),
);

const RAM = [
	{ label: "With Wazuh", mib: 4562, shown: "4,562 MiB" },
	{ label: "Rust core only", mib: 1977, shown: "1,977 MiB" },
] as const;

function RunsPlot() {
	const [hovered, setHovered] = useState<Dot | null>(null);
	const { ref, time, replay, done } = usePlayhead<HTMLDivElement>(REPLAY_S);
	const lockedSoFar = CONTAINMENT_RUNS.filter((s) => s <= time).length;
	return (
		<figure className="plot">
			<figcaption>
				<h3>30 test drops, 30 locked</h3>
				<p>
					{hovered
						? `This one took ${hovered.seconds.toFixed(2)} s.`
						: done
							? "Seconds from a test file landing to being locked. One dot per run."
							: `All 30 at real speed: ${lockedSoFar} locked after ${time.toFixed(1)} s.`}
				</p>
			</figcaption>
			<div className="plot-area" ref={ref} onPointerLeave={() => setHovered(null)}>
				<div className="plot-mean" style={{ left: `${(MEAN_S / AXIS_MAX_S) * 100}%` }}>
					<span>mean 3.00 s</span>
				</div>
				{!done && <div className="plot-now" style={{ left: `${(time / AXIS_MAX_S) * 100}%` }} />}
				{DOTS.map((dot) => (
					<span
						key={dot.run}
						className="plot-dot"
						data-waiting={time < dot.seconds ? "" : undefined}
						data-hovered={hovered?.run === dot.run ? "" : undefined}
						style={
							{
								left: `${((dot.bin + 0.5) * BIN_S * 100) / AXIS_MAX_S}%`,
								"--level": dot.level,
							} as CSSProperties
						}
						onPointerEnter={() => setHovered(dot)}
					/>
				))}
			</div>
			<div className="plot-axis" aria-hidden="true">
				{[0, 1, 2, 3, 4, 5].map((s) => (
					<span key={s} style={{ left: `${(s / AXIS_MAX_S) * 100}%` }}>
						{s === AXIS_MAX_S ? "5 s" : s}
					</span>
				))}
			</div>
			<button type="button" className="text-button plot-replay" onClick={replay}>
				Replay at real speed
			</button>
			<details>
				<summary>Show the numbers</summary>
				<p className="plot-values">{CONTAINMENT_RUNS.map((s) => s.toFixed(2)).join("  ")}</p>
				<p>
					Median 2.89 s, 95th percentile 4.17 s. <a href={LINKS.rawRuns}>Raw JSON on GitHub</a>
				</p>
			</details>
		</figure>
	);
}

export function Measured() {
	return (
		<section id="measured" className="measured" aria-labelledby="measured-title">
			<div className="wrap">
				<div className="measured-head">
					<h2 id="measured-title" className="title">
						Measured, misses included
					</h2>
					<p>
						We ran these on a live deployment and published the raw data. The failures are in there
						too.
					</p>
				</div>
				<div className="measured-grid">
					<RunsPlot />
					<div className="measured-side">
						<figure>
							<figcaption>
								<h3>It flagged 27 of 30 known malware hashes</h3>
								<p>We sent hashes and file names, not the malware files themselves.</p>
							</figcaption>
							<div className="cells" aria-hidden="true">
								{OUTCOME_CELLS.map((cell) => (
									<span key={cell.key} data-outcome={cell.id} />
								))}
							</div>
							<ul className="cells-key">
								{OUTCOMES.map((outcome) => (
									<li key={outcome.id}>
										<span data-outcome={outcome.id} aria-hidden="true" />
										<b>{outcome.count}</b> {outcome.label}
									</li>
								))}
							</ul>
						</figure>
						<figure>
							<figcaption>
								<h3>The server needs less than half the memory</h3>
							</figcaption>
							<div className="bars">
								{RAM.map((row) => (
									<div key={row.label}>
										<span className="bars-label">{row.label}</span>
										<span className="bars-track">
											<span style={{ width: `${(row.mib / 4562) * 100}%` }} />
										</span>
										<span className="bars-value">{row.shown}</span>
									</div>
								))}
							</div>
						</figure>
					</div>
				</div>
				<div className="limits">
					<h3>Where it falls short today</h3>
					<p>
						Unknown documents and archives, including Office files with macros, are logged without
						asking you. The timed runs used the harmless EICAR test file, on one endpoint, one file
						at a time. Brand new malware may do worse than these known hashes did.{" "}
						<a href={LINKS.metricsDocs}>Read the full evaluation</a> (in Indonesian).
					</p>
				</div>
			</div>
		</section>
	);
}
