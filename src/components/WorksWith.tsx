import type { ReactNode } from "react";
import { BrandIcon, type BrandIconName } from "./BrandIcon.tsx";

function Name({ icon, children }: { icon?: BrandIconName; children: ReactNode }) {
	return (
		<span className="ww-name">
			{icon && <BrandIcon name={icon} className="ww-icon" />}
			{children}
		</span>
	);
}

export function WorksWith() {
	return (
		<section className="wrap ww" aria-labelledby="ww-title">
			<h2 id="ww-title" className="title">
				Works with what you already run
			</h2>
			<p className="ww-prose">
				Files are checked with <Name icon="virustotal">VirusTotal</Name>, <Name>MalwareBazaar</Name>
				, <Name>MISP</Name> and <Name>AlienVault OTX</Name>. Links go to{" "}
				<Name icon="google">Safe Browsing</Name> and <Name>URLScan</Name>. Explanations come from{" "}
				<Name icon="gemini">Gemini</Name>, <Name>OpenAI</Name>, <Name icon="claude">Claude</Name> or
				your own <Name icon="ollama">Ollama</Name>. Questions reach you in{" "}
				<Name icon="telegram">Telegram</Name>. Your coding agent connects over{" "}
				<Name icon="mcp">MCP</Name>. Already on <Name>Wazuh</Name> or <Name icon="n8n">n8n</Name>?
				Keep them.
			</p>
		</section>
	);
}
