import { type DragEvent, useRef, useState } from "react";
import { sha256Hex } from "../lib/auditChain.ts";

const MAX_BYTES = 200 * 1024 * 1024;
const DECEPTIVE_NAME = /\.(pdf|docx?|xlsx?|jpe?g|png|txt)\.(exe|scr|com|bat|cmd|js|vbs|ps1|lnk)$/i;

type State =
	| { kind: "empty" }
	| { kind: "busy"; name: string }
	| { kind: "error"; message: string }
	| { kind: "done"; name: string; payload: string };

export function HashDrop() {
	const [state, setState] = useState<State>({ kind: "empty" });
	const [over, setOver] = useState(false);
	const latest = useRef(0);

	async function read(file: File | undefined) {
		if (!file) return;
		// A big file can finish hashing after a newer, smaller one. Only the newest may report.
		const request = ++latest.current;
		if (file.size > MAX_BYTES) {
			setState({
				kind: "error",
				message: "That file is over 200 MB. Pick a smaller one for this demo.",
			});
			return;
		}
		setState({ kind: "busy", name: file.name });
		try {
			const hash = await sha256Hex(await file.arrayBuffer());
			if (request !== latest.current) return;
			const payload = JSON.stringify(
				{
					sha256_after: hash,
					path: `~/Downloads/${file.name}`,
					size: file.size,
					is_double_extension: DECEPTIVE_NAME.test(file.name),
					mtime: new Date(file.lastModified).toISOString(),
				},
				null,
				2,
			);
			setState({ kind: "done", name: file.name, payload });
		} catch {
			if (request !== latest.current) return;
			setState({
				kind: "error",
				message: "The browser could not read that file. Try another one.",
			});
		}
	}

	function onDrop(event: DragEvent) {
		event.preventDefault();
		setOver(false);
		void read(event.dataTransfer.files[0]);
	}

	return (
		<div className="lab-item">
			<h3>Your files stay on your machines</h3>
			<p>
				The agent sends a fingerprint and some metadata, never the contents. Drop any file here to
				see what that looks like. It is hashed in this tab and goes nowhere.
			</p>
			<label
				className="drop"
				data-over={over ? "" : undefined}
				onDragOver={(event) => {
					event.preventDefault();
					setOver(true);
				}}
				onDragLeave={() => setOver(false)}
				onDrop={onDrop}
			>
				<input type="file" onChange={(event) => void read(event.target.files?.[0])} />
				<span>
					{state.kind === "busy" ? `Hashing ${state.name}` : "Drop a file, or "}
					{state.kind !== "busy" && <u>choose one</u>}
				</span>
			</label>
			<div aria-live="polite">
				{state.kind === "error" && <p className="drop-error">{state.message}</p>}
				{state.kind === "done" && (
					<>
						<pre className="payload">{state.payload}</pre>
						<p className="lab-foot">
							That is the core of the alert. {state.name} itself was not sent.
						</p>
					</>
				)}
			</div>
		</div>
	);
}
