import { useState } from "react";
import { ENDPOINT_COMMAND, LINKS, SERVER_COMMANDS } from "../data/content.ts";
import { useCopy } from "../lib/hooks.ts";
import { OuiIcon } from "./OuiIcon.tsx";

function CommandLine({ command }: { command: string }) {
	const { status, copy } = useCopy();
	return (
		<div className="cmd">
			<code>{command}</code>
			<button type="button" onClick={() => void copy(command)} aria-live="polite">
				<OuiIcon type={status === "copied" ? "check" : "copy"} size={14} />
				{status === "copied" ? "Copied" : status === "failed" ? "Select and copy" : "Copy"}
			</button>
		</div>
	);
}

export function Deploy({ onOpenLogin }: { onOpenLogin: () => void }) {
	const [option, setOption] = useState(SERVER_COMMANDS[0]);
	return (
		<section id="deploy" className="wrap deploy" aria-labelledby="deploy-title">
			<h2 id="deploy-title" className="title">
				One command for the server, one for each machine
			</h2>
			<div className="deploy-grid">
				<div className="terminal">
					<div className="terminal-step">
						<h3>On your server</h3>
						<div className="terminal-options" role="group" aria-label="Install options">
							{SERVER_COMMANDS.map((item) => (
								<button
									key={item.id}
									type="button"
									aria-pressed={item.id === option?.id}
									onClick={() => setOption(item)}
								>
									{item.label}
								</button>
							))}
						</div>
						<CommandLine key={option?.id} command={option?.command ?? ""} />
						<p>Needs Docker. Secrets are generated for you, on amd64 or arm64.</p>
					</div>
					<div className="terminal-step">
						<h3>On each endpoint</h3>
						<CommandLine command={ENDPOINT_COMMAND} />
						<p>
							Windows and macOS installers are on your server’s <code>/install</code> page. New
							machines wait for an admin to approve them.
						</p>
					</div>
				</div>
				<aside className="cloud">
					<h3>Rather not run a server?</h3>
					<p>
						str8 Cloud gives your team its own workspace, with separate containers, storage and
						subdomain. It is a small beta, so there is no uptime guarantee yet.
					</p>
					<a href={LINKS.cloudPortal} className="btn btn-plain">
						Open str8 Cloud
					</a>
					<button type="button" className="text-button" onClick={onOpenLogin}>
						I have a workspace
					</button>
				</aside>
			</div>
			<p className="deploy-foot">
				Free under GPL-2.0. Read the <a href={LINKS.deploymentDocs}>deployment guide</a>, the{" "}
				<a href={LINKS.architectureDocs}>architecture</a> or the{" "}
				<a href={LINKS.threatModelDocs}>threat model</a>.
			</p>
		</section>
	);
}
