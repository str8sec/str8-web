import type { OuiIconType } from "../components/OuiIcon.tsx";

export const LINKS = {
	github: "https://github.com/str8sec/str8",
	githubFlow: "https://github.com/str8sec/str8-flow",
	cloudPortal: "https://cloud.str8sec.id",
	release: "https://github.com/str8sec/str8/releases/tag/v1.3.0",
	deploymentDocs: "https://github.com/str8sec/str8/blob/main/docs/en/DEPLOYMENT.md",
	architectureDocs: "https://github.com/str8sec/str8/blob/main/docs/en/ARCHITECTURE.md",
	threatModelDocs: "https://github.com/str8sec/str8/blob/main/docs/en/THREAT-MODEL.md",
	license: "https://github.com/str8sec/str8/blob/main/LICENSE",
} as const;

export interface HeroIncident {
	id: string;
	severity: "CRITICAL" | "HIGH";
	title: string;
	host: string;
	source: string;
	mitre: string;
	hashPrefix: string;
	feeds: string;
	confidence: string;
	summary: string;
	actionLabel: string;
	containedLabel: string;
	restoreLabel: string;
	ackMs: number;
	auditHash: string;
}

export const HERO_INCIDENTS: HeroIncident[] = [
	{
		id: "INC-4091",
		severity: "CRITICAL",
		title: "drop.bin dropped in Downloads",
		host: "linux-01",
		source: "FIM sha256",
		mitre: "T1204.002",
		hashPrefix: "9f86d081884c",
		feeds: "4 of 6 malicious",
		confidence: "96%",
		summary:
			"Metadata and hash match known loader families across VirusTotal, MalwareBazaar, MISP OSINT, and OTX. Raw file stayed on disk.",
		actionLabel: "Quarantine file",
		containedLabel: "Locked in Vault (chmod 0000)",
		restoreLabel: "Restore file",
		ackMs: 17,
		auditHash: "a4c19d7e0b23",
	},
	{
		id: "INC-4092",
		severity: "HIGH",
		title: "login-verify.example contacted",
		host: "win-02",
		source: "URL telemetry",
		mitre: "T1566.002",
		hashPrefix: "3b14f209c8a1",
		feeds: "2 of 2 URL feeds hit",
		confidence: "91%",
		summary:
			"Flagged for credential phishing by Google Safe Browsing and URLScan.io. Protected allowlist passed.",
		actionLabel: "Sinkhole domain",
		containedLabel: "Host sinkhole active",
		restoreLabel: "Remove sinkhole",
		ackMs: 15,
		auditHash: "e72f018b64d9",
	},
	{
		id: "INC-4093",
		severity: "HIGH",
		title: "curl pipe to shell (rule 110051)",
		host: "prod-web-03",
		source: "/proc lineage",
		mitre: "T1059.004",
		hashPrefix: "7d42e110a5bc",
		feeds: "Behavioral chain",
		confidence: "88%",
		summary:
			"Unexpected child shell spawned from curl under an application account. Queued for analyst approval before terminating.",
		actionLabel: "Approve HITL",
		containedLabel: "Process stopped via HITL",
		restoreLabel: "Mark resolved",
		ackMs: 19,
		auditHash: "c9804ab215f1",
	},
];

export interface ProofPlatform {
	label: string;
	icon: OuiIconType;
}

export const PROOF_PLATFORMS: ProofPlatform[] = [
	{ label: "Linux /proc", icon: "osLinux" },
	{ label: "Windows Sysmon", icon: "osWindows" },
	{ label: "macOS Rust", icon: "osMac" },
	{ label: "SQLite FTS5", icon: "database" },
	{ label: "6 Intel Feeds", icon: "securityApp" },
	{ label: "MCP Server", icon: "console" },
];

export interface PolicyModeContent {
	id: "auto" | "hitl";
	label: string;
	shortSub: string;
	heading: string;
	sentence: string;
	bg: string;
	ink: string;
	mutedInk: string;
	statusLine: string;
	detail: string;
}

export const POLICY_MODES: Record<"auto" | "hitl", PolicyModeContent> = {
	auto: {
		id: "auto",
		label: "Auto",
		shortSub: "CRITICAL events",
		heading: "Contain on sight.",
		sentence:
			"When threat intel consensus and AI triage agree on a critical malware hit, soar-agent locks the file in the Quarantine Vault in under 20 ms.",
		bg: "#0F141D",
		ink: "#FFFFFF",
		mutedInk: "#C6D0DE",
		statusLine: "Vault lock: 14 to 20 ms ACK, reversible",
		detail: "Every automatic action appends a SHA-256 hash-chained audit record.",
	},
	hitl: {
		id: "hitl",
		label: "HITL",
		shortSub: "Approve first",
		heading: "Gate every action.",
		sentence:
			"Route high-severity process chains and phishing sinkholes to Telegram callbacks or the Web Console so analysts approve or dismiss before execution.",
		bg: "#005EA6",
		ink: "#FFFFFF",
		mutedInk: "#DCEAF8",
		statusLine: "Channels: Telegram Bot and Web HITL queue",
		detail: "Protected allowlists prevent accidental blocking of core infrastructure.",
	},
};

export interface PipelineStage {
	id: string;
	clause: string;
	fieldBg: string;
	fieldInk: string;
	badgeText: string;
	badgeBg: string;
	badgeInk: string;
	rows: { label: string; value: string }[];
	footerStat: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
	{
		id: "hash",
		clause: "First the agent\nhashes it.",
		fieldBg: "#F2F5F9",
		fieldInk: "#0F141D",
		badgeText: "Captured",
		badgeBg: "#DCE8F6",
		badgeInk: "#004B86",
		rows: [
			{ label: "Host", value: "linux-01" },
			{ label: "Artifact", value: "drop.bin" },
			{ label: "Payload", value: "1.4 KB metadata" },
		],
		footerStat: "Raw file stays on disk",
	},
	{
		id: "feeds",
		clause: "Then six feeds\nvote on it.",
		fieldBg: "#DCE8F6",
		fieldInk: "#0F141D",
		badgeText: "4 of 6 hit",
		badgeBg: "#FEF3C7",
		badgeInk: "#92400E",
		rows: [
			{ label: "VT / MB / OTX", value: "Malicious" },
			{ label: "Cache TTL", value: "7d malicious" },
			{ label: "Indexer RAM", value: "39.57 MiB" },
		],
		footerStat: "SQLite WAL and FTS5",
	},
	{
		id: "triage",
		clause: "Then AI maps\nthe tactic.",
		fieldBg: "#005EA6",
		fieldInk: "#FFFFFF",
		badgeText: "T1204.002",
		badgeBg: "#FDE8E7",
		badgeInk: "#9E1C14",
		rows: [
			{ label: "Orchestrator", value: "str8-flow" },
			{ label: "Idle RAM", value: "5.49 MiB" },
			{ label: "Confidence", value: "96% critical" },
		],
		footerStat: "Primary + fallback LLM",
	},
	{
		id: "vault",
		clause: "Then the vault\nlocks it.",
		fieldBg: "#0F141D",
		fieldInk: "#FFFFFF",
		badgeText: "Contained",
		badgeBg: "#DFF4F2",
		badgeInk: "#01635B",
		rows: [
			{ label: "Action", value: "chmod 0000" },
			{ label: "ACK latency", value: "17 ms" },
			{ label: "Audit chain", value: "SHA-256 verified" },
		],
		footerStat: "One-click restore ready",
	},
];

export interface ConsoleCommand {
	id: string;
	name: string;
	keycap: string;
	path: string;
	description: string;
	image: string;
	alt: string;
	thumbLabel: string;
}

export const CONSOLE_COMMANDS: ConsoleCommand[] = [
	{
		id: "fim",
		name: "File Integrity Vault",
		keycap: "F",
		path: "/fim",
		description:
			"Inspect MD5, SHA-1, SHA-256 diffs, permissions, inode changes, and restore quarantined files across Linux and Windows.",
		image: "/images/str8-fim.png",
		alt: "str8 File Integrity Monitoring view showing tracked files and hash diffs",
		thumbLabel: "FIM Vault",
	},
	{
		id: "events",
		name: "Security Events & WAL",
		keycap: "E",
		path: "/events",
		description:
			"Search and filter alerts served by soar-indexer-rs in 39.57 MiB RAM, with CSV export and direct response triggers.",
		image: "/images/str8-events.png",
		alt: "str8 Security Events console showing alert timeline and top endpoints",
		thumbLabel: "Events",
	},
	{
		id: "mitre",
		name: "MITRE ATT&CK Matrix",
		keycap: "M",
		path: "/mitre",
		description:
			"Review 30-day rule telemetry plotted against ATT&CK tactics, including process_chain.rs rules 110001 to 110055.",
		image: "/images/str8-mitre.png",
		alt: "str8 MITRE ATT&CK matrix highlighting active rule hits",
		thumbLabel: "MITRE",
	},
	{
		id: "intel",
		name: "Threat Intel & AI Triage",
		keycap: "T",
		path: "/threat-intel",
		description:
			"Read consolidated verdicts from six feeds alongside primary and fallback LLM reasoning across Gemini, OpenAI, Anthropic, or Ollama.",
		image: "/images/str8-threat-intel.png",
		alt: "str8 Threat Intel and AI triage verdict breakdown",
		thumbLabel: "Threat Intel",
	},
	{
		id: "agents",
		name: "Fleet Agent Control",
		keycap: "A",
		path: "/agents",
		description:
			"Monitor Rust soar-agent v0.4.0 health, poll token rotation, vault sync status, and 14 to 20 ms command execution ACKs.",
		image: "/images/str8-agents.png",
		alt: "str8 Fleet Agents view listing active Rust endpoints",
		thumbLabel: "Agents",
	},
	{
		id: "network",
		name: "Fleet Network Map",
		keycap: "N",
		path: "/network-map",
		description:
			"View hub-and-spoke endpoint relationships with risk status indicators and quick pivot into host alert logs.",
		image: "/images/str8-network-map.png",
		alt: "str8 interactive network map plotting fleet endpoints",
		thumbLabel: "Network Map",
	},
	{
		id: "overview",
		name: "Overview & MCP Server",
		keycap: "O",
		path: "/",
		description:
			"Check module health from one console or connect AI coding tools via JSON-RPC 2.0 stdio with 2FA-gated scoped API keys.",
		image: "/images/str8-overview.png",
		alt: "str8 Overview dashboard showing platform health and modules",
		thumbLabel: "Overview",
	},
];

export const FILMSTRIP_IDS = ["overview", "events", "mitre", "network"] as const;

export interface InstallPreset {
	id: string;
	label: string;
	command: string;
}

export const INSTALL_PRESETS: InstallPreset[] = [
	{
		id: "https",
		label: "HTTPS",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | sudo bash -s -- --domain str8.yourcompany.com",
	},
	{
		id: "local",
		label: "Local",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | bash",
	},
	{
		id: "telegram",
		label: "v1.3.0 + TG",
		command:
			"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | sudo bash -s -- --domain str8.yourcompany.com --version 1.3.0 --with-telegram",
	},
];

export interface DeployMode {
	id: "selfhost" | "cloud" | "hybrid";
	name: string;
	figure: string;
	period: string;
	description: string;
	primaryLabel: string;
	primaryHref?: string;
	primaryAction?: "cloud-login" | "selfhost-login";
	secondaryLabel?: string;
	secondaryAction?: "cloud-login" | "selfhost-login";
	secondaryHref?: string;
}

export const DEPLOY_MODES: DeployMode[] = [
	{
		id: "selfhost",
		name: "Self-Host",
		figure: "$0",
		period: "GPL-2.0 forever",
		description:
			"Run the Native Rust Core stack on your own Linux host with multi-arch images, SQLite WAL/FTS5 storage, and optional automatic Caddy TLS. No JVM heap tuning required.",
		primaryLabel: "Open self-hosted instance",
		primaryAction: "selfhost-login",
		secondaryLabel: "Read deployment guide",
		secondaryHref: LINKS.deploymentDocs,
	},
	{
		id: "cloud",
		name: "str8 Cloud",
		figure: "Beta",
		period: "isolated tenant",
		description:
			"Sign in with Google or email verification on cloud.str8sec.id. Each workspace runs inside dedicated containers and isolated SQLite volumes under its own subdomain.",
		primaryLabel: "Launch str8 Cloud",
		primaryHref: LINKS.cloudPortal,
		secondaryLabel: "Open existing workspace",
		secondaryAction: "cloud-login",
	},
	{
		id: "hybrid",
		name: "Hybrid Wazuh",
		figure: "4.14+",
		period: "hybrid mode",
		description:
			"Keep existing Wazuh agents and n8n 2.48 playbooks while routing endpoint alerts into str8-flow, soar-indexer-rs, and the Next.js Web HITL queue.",
		primaryLabel: "Read architecture docs",
		primaryHref: LINKS.architectureDocs,
		secondaryLabel: "Inspect threat model",
		secondaryHref: LINKS.threatModelDocs,
	},
];
