export const LINKS = {
	github: "https://github.com/str8sec/str8",
	githubFlow: "https://github.com/str8sec/str8-flow",
	release: "https://github.com/str8sec/str8/releases/tag/v1.3.0",
	deploymentDocs: "https://github.com/str8sec/str8/blob/main/docs/en/DEPLOYMENT.md",
	architectureDocs: "https://github.com/str8sec/str8/blob/main/docs/en/ARCHITECTURE.md",
	threatModelDocs: "https://github.com/str8sec/str8/blob/main/docs/en/THREAT-MODEL.md",
	license: "https://github.com/str8sec/str8/blob/main/LICENSE",
} as const;

export interface WuiTab {
	id: string;
	label: string;
	path: string;
	image: string;
	caption: string;
}

export const WUI_TABS: WuiTab[] = [
	{
		id: "overview",
		label: "Overview",
		path: "/",
		image: "/images/str8-overview.png",
		caption: "Unified SOC hub showing active Rust agents, stack health, threat events, and quick module navigation.",
	},
	{
		id: "events",
		label: "Security Events",
		path: "/events",
		image: "/images/str8-events.png",
		caption: "Server-side search, severity and agent filtering, daily trends, CSV export, and Active Response triggers.",
	},
	{
		id: "intel",
		label: "Threat Intel & AI",
		path: "/threat-intel",
		image: "/images/str8-threat-intel.png",
		caption: "Multi-source consensus verdicts paired with AI reasoning, MITRE ATT&CK mapping, and mitigation guidance.",
	},
	{
		id: "mitre",
		label: "MITRE ATT&CK",
		path: "/mitre",
		image: "/images/str8-mitre.png",
		caption: "Live 30-day rule telemetry mapped across tactics and techniques backed by soar-indexer-rs.",
	},
	{
		id: "network",
		label: "Network Map",
		path: "/network-map",
		image: "/images/str8-network-map.png",
		caption: "Hub-and-spoke fleet topology with host risk indicators across Linux, Windows, and macOS endpoints.",
	},
	{
		id: "agents",
		label: "Fleet Agents",
		path: "/agents",
		image: "/images/str8-agents.png",
		caption: "Command execution ACK history, Quarantine Vault manifest sync, one-click restore, and poll token rotation.",
	},
	{
		id: "fim",
		label: "File Integrity",
		path: "/fim",
		image: "/images/str8-fim.png",
		caption: "Per-file forensic inventory tracking MD5, SHA1, SHA256, permissions, ownership, inode, and change history.",
	},
];

export interface MetricItem {
	value: string;
	label: string;
	detail: string;
}

export const FOOTPRINT_METRICS: MetricItem[] = [
	{
		value: "5.49 MiB",
		label: "str8-flow idle RAM",
		detail: "Native Rust orchestrator replacing heavy legacy workflow runtimes.",
	},
	{
		value: "39.57 MiB",
		label: "soar-indexer-rs RAM",
		detail: "OpenSearch-compatible SQLite WAL/FTS5 replacing ~2.6 GiB JVM/Wazuh.",
	},
	{
		value: "14-20 ms",
		label: "ACK latency",
		detail: "Cross-platform soar-agent v0.4.0 command reporting on Rust.",
	},
	{
		value: "6 Feeds",
		label: "Threat intel consensus",
		detail: "VirusTotal, MISP, MalwareBazaar, OTX, Google Safe Browsing, URLScan.io.",
	},
];

export interface PipelineStep {
	step: string;
	title: string;
	component: string;
	summary: string;
	detail: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
	{
		step: "01",
		title: "Endpoint Detection",
		component: "soar-agent v0.4.0",
		summary: "Monitors ~/Downloads, ~/Desktop, USB mounts, and canary decoys with /proc and Sysmon rules 110001-110055.",
		detail: "Only file metadata and SHA-256 hashes leave the endpoint (1-2 KB payload). Raw file contents are never uploaded.",
	},
	{
		step: "02",
		title: "Noise Filtering",
		component: "Pre-filter Engine",
		summary: "Suppresses temporary browser downloads, 0-byte artifacts, post-quarantine deletes, and 5-minute duplicates.",
		detail: "Keeps external threat intelligence API quotas focused strictly on real, actionable endpoint changes.",
	},
	{
		step: "03",
		title: "Multi-Source Intel",
		component: "SQLite Verdict Cache",
		summary: "Evaluates hashes and URLs across 6 intelligence feeds backed by a differential-TTL cache.",
		detail: "Cache TTLs: 7 days malicious, 24 hours clean, 6 hours unknown. Works cleanly with local MISP OSINT feeds.",
	},
	{
		step: "04",
		title: "AI Agent Triage",
		component: "Primary + Fallback LLM",
		summary: "Generates structured reasoning, MITRE ATT&CK mapping, and response recommendations.",
		detail: "Dynamic routing across Gemini, OpenAI, Anthropic, or self-hosted Ollama/vLLM with automatic failover.",
	},
	{
		step: "05",
		title: "Tiered Containment",
		component: "Auto + HITL Governance",
		summary: "Isolates CRITICAL high-confidence threats immediately while escalating HIGH incidents for analyst review.",
		detail: "Analysts approve or dismiss actions directly through interactive Telegram callbacks or the Web Console HITL queue.",
	},
	{
		step: "06",
		title: "Vault & Audit Trail",
		component: "SHA-256 Hash Chain",
		summary: "Locks malicious files inside Quarantine Vault (chmod 0000 or Windows ACLs) with one-click restore.",
		detail: "Every detection, approval, and endpoint ACK is recorded in a tamper-evident hash-chained audit trail.",
	},
];

export interface InstallTab {
	id: string;
	label: string;
	hint: string;
	command: string;
}

export const INSTALL_TABS: InstallTab[] = [
	{
		id: "https",
		label: "Production HTTPS",
		hint: "Deploys the full Native Rust Core stack with automatic TLS certificates via Caddy.",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | sudo bash -s -- --domain str8.yourcompany.com",
	},
	{
		id: "local",
		label: "Local / HTTP",
		hint: "Starts on http://localhost:3000 with auto-generated secrets and zero external proxy setup.",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | bash",
	},
	{
		id: "telegram",
		label: "Pinned v1.3.0 + Telegram",
		hint: "Pins a SemVer multi-arch release and enables the Telegram HITL callback poller and health monitor.",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | sudo bash -s -- --domain str8.yourcompany.com --version 1.3.0 --with-telegram",
	},
];

export interface ArchLayer {
	layer: string;
	title: string;
	items: string[];
}

export const ARCH_LAYERS: ArchLayer[] = [
	{
		layer: "Layer 1",
		title: "Endpoint Fleet",
		items: [
			"soar-agent v0.4.0 in Rust (Linux, Windows, macOS)",
			"FIM + process_chain.rs (Sysmon and /proc rules 110001-110055)",
			"Quarantine Vault, heartbeat manifest sync, command ACKs",
			"Optional legacy Wazuh Agent compatibility",
		],
	},
	{
		layer: "Layer 2",
		title: "Orchestration & AI",
		items: [
			"str8-flow native Rust workflow engine (5.49 MiB idle RAM)",
			"Primary and fallback LLM provider routing",
			"Optional n8n 2.48.8 legacy playbook baseline",
			"soar_mcp_server.py (JSON-RPC 2.0 stdio MCP server)",
		],
	},
	{
		layer: "Layer 3",
		title: "Control Plane & Intel",
		items: [
			"fleet-monitor API with SQLite durable event store",
			"soar-indexer-rs (Axum + SQLite WAL/FTS5 on :9200)",
			"misp-index CIRCL OSINT feed sync and differential TTL cache",
			"RBAC with token_version revalidation and scoped M2M keys",
		],
	},
	{
		layer: "Layer 4",
		title: "Dashboard & HITL",
		items: [
			"Next.js 16.5 str8 Web UI with single-domain /install portal",
			"Web HITL approval queue and alert triage lifecycle",
			"Bidirectional Telegram Bot callbacks and alert-log service",
			"fleet-tui.py curses console over SSH",
		],
	},
];
