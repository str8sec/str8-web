import { useEffect, useRef, useState } from "react";
import {
	type AuditEntry,
	type AuditFields,
	buildChain,
	firstBrokenEntry,
} from "../lib/auditChain.ts";

const ROWS: readonly AuditFields[] = [
	{
		ts: "2026-12-09T14:52:56",
		actor: "soar-agent",
		role: "system",
		action: "quarantine",
		target: "invoice_2026.pdf.exe",
		status: "ok",
		ip: "",
		detail: "critical",
	},
	{
		ts: "2026-12-09T15:04:11",
		actor: "dewi",
		role: "analyst",
		action: "approve",
		target: "backup-helper.exe",
		status: "ok",
		ip: "10.0.0.7",
		detail: "hitl",
	},
	{
		ts: "2026-12-09T15:10:02",
		actor: "bagus",
		role: "admin",
		action: "restore",
		target: "payroll_update.ps1",
		status: "ok",
		ip: "10.0.0.9",
		detail: "false positive",
	},
	{
		ts: "2026-12-09T15:31:40",
		actor: "bagus",
		role: "admin",
		action: "revoke key",
		target: "ci-readonly",
		status: "ok",
		ip: "10.0.0.9",
		detail: "",
	},
];

export function AuditLab() {
	const [original, setOriginal] = useState<readonly AuditEntry[]>([]);
	const [chain, setChain] = useState<readonly AuditEntry[]>([]);
	const [brokenAt, setBrokenAt] = useState(-1);
	const verdict = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let live = true;
		void buildChain(ROWS).then((built) => {
			if (!live) return;
			setOriginal(built);
			setChain(built);
		});
		return () => {
			live = false;
		};
	}, []);

	useEffect(() => {
		let live = true;
		void firstBrokenEntry(chain).then((index) => {
			if (live) setBrokenAt(index);
		});
		return () => {
			live = false;
		};
	}, [chain]);

	const broken = brokenAt >= 0;
	return (
		<div className="lab-item">
			<h3>The audit log notices edits</h3>
			<p>
				Each entry’s hash includes the one before it. Change a name below, as someone covering their
				tracks would, and the check fails from that entry on.
			</p>
			<div className="audit" data-broken={broken ? "" : undefined}>
				<ol>
					{chain.map((entry, i) => (
						<li key={entry.entryHash} data-bad={broken && i >= brokenAt ? "" : undefined}>
							<input
								aria-label={`Actor of entry ${i + 1}`}
								value={entry.actor}
								maxLength={24}
								spellCheck={false}
								autoComplete="off"
								onChange={(event) => {
									const actor = event.target.value;
									setChain(chain.map((row, j) => (j === i ? { ...row, actor } : row)));
								}}
							/>
							<span className="audit-what">
								{entry.action} <span>{entry.target}</span>
							</span>
							<code>{entry.entryHash.slice(0, 10)}</code>
						</li>
					))}
				</ol>
				<div className="audit-verdict" role="status" ref={verdict} tabIndex={-1}>
					<span>
						{broken
							? `Chain broken at entry ${brokenAt + 1}. ${brokenAt} of ${chain.length} verified.`
							: `Chain intact. ${chain.length} of ${chain.length} verified.`}
					</span>
					{broken && (
						<button
							type="button"
							className="text-button"
							onClick={() => {
								setChain(original);
								verdict.current?.focus();
							}}
						>
							Put it back
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
