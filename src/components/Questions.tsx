import { LINKS } from "../data/content.ts";

export function Questions() {
	return (
		<section id="questions" className="wrap questions" aria-labelledby="questions-title">
			<h2 id="questions-title" className="title">
				Before you install
			</h2>
			<div className="questions-grid">
				<div>
					<h3>What is str8?</h3>
					<p>
						str8 is an open-source SOAR: security orchestration, automation and response. A Rust
						agent reports new and changed files on Linux, Windows and macOS. Your server checks
						their hashes against threat feeds, then quarantines malware or asks you first.
					</p>
				</div>
				<div>
					<h3>What does the server need?</h3>
					<p>
						Docker on a Linux machine with 4 GB of memory and 20 GB of disk, plus a free VirusTotal
						API key. Telegram questions and AI explanations are optional and use your own keys.
					</p>
				</div>
				<div>
					<h3>Do I need Wazuh?</h3>
					<p>
						No. Since version 1.2.0, str8 runs on its own agent and indexer. You can still turn
						Wazuh on as a backend, but the server then needs at least 12 GB of memory.
					</p>
				</div>
				<div>
					<h3>Do my files leave my machines?</h3>
					<p>
						No. The agent sends paths, owners, permissions, timestamps and hashes, never file
						contents. If you turn on an AI provider, it gets the alert details, not the file.
					</p>
				</div>
				<div>
					<h3>What if it locks the wrong file?</h3>
					<p>
						Restore it from the dashboard. Quarantine moves and locks a file but never deletes it,
						and restoring puts it back where it was.
					</p>
				</div>
				<div>
					<h3>Is it free?</h3>
					<p>
						Yes. The code is under <a href={LINKS.license}>GPL-2.0</a> and you can host it yourself.
						str8 Cloud, which we host for you, is a small beta.
					</p>
				</div>
			</div>
		</section>
	);
}
