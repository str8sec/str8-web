export const LINKS = {
	github: "https://github.com/str8sec/str8",
	githubFlow: "https://github.com/str8sec/str8-flow",
	cloudPortal: "https://cloud.str8sec.id",
	releases: "https://github.com/str8sec/str8/releases",
	deploymentDocs: "https://github.com/str8sec/str8/blob/main/docs/en/DEPLOYMENT.md",
	architectureDocs: "https://github.com/str8sec/str8/blob/main/docs/en/ARCHITECTURE.md",
	threatModelDocs: "https://github.com/str8sec/str8/blob/main/docs/en/THREAT-MODEL.md",
	metricsDocs: "https://github.com/str8sec/str8/blob/main/docs/evaluasi/EVALUASI-METRIK.md",
	rawRuns: "https://github.com/str8sec/str8/blob/main/docs/evaluasi/bench-mttr-drop-20261225.json",
	contributing: "https://github.com/str8sec/str8/blob/main/CONTRIBUTING.md",
	issues: "https://github.com/str8sec/str8/issues",
	license: "https://github.com/str8sec/str8/blob/main/LICENSE",
} as const;

export interface ConsoleView {
	id: string;
	tab: string;
	title: string;
	body: string;
	image: string;
	/** Close-up cut from the same screen, with its pixel size. */
	zoom: { src: string; width: number; height: number };
	alt: string;
}

export const CONSOLE_VIEWS: readonly ConsoleView[] = [
	{
		id: "events",
		tab: "Security events",
		title: "Start with what needs you",
		body: "Every alert from every endpoint, sorted by severity and triage state. Filter it, export it to CSV, or act on it from the same row.",
		image: "/images/str8-events.webp",
		zoom: { src: "/images/zoom-events.webp", width: 1362, height: 566 },
		alt: "Security events view with severity totals, a severity breakdown chart and triage filters",
	},
	{
		id: "intel",
		tab: "Threat intel",
		title: "Read why, not only what",
		body: "Each verdict shows which feeds agreed, how the AI read it, the ATT&CK technique and what to do next.",
		image: "/images/str8-threat-intel.webp",
		zoom: { src: "/images/zoom-threat-intel.webp", width: 1502, height: 246 },
		alt: "Threat intelligence view explaining a malicious double-extension file, with a quarantine button",
	},
	{
		id: "fim",
		tab: "File integrity",
		title: "Follow one file through time",
		body: "Hashes, owner, permissions and inode for each watched path, with the full history of how they changed.",
		image: "/images/str8-fim.webp",
		zoom: { src: "/images/zoom-fim.webp", width: 1390, height: 598 },
		alt: "Integrity monitoring view with a file list and the metadata of one selected file",
	},
	{
		id: "mitre",
		tab: "MITRE ATT&CK",
		title: "See which techniques hit you",
		body: "Thirty days of rule hits laid over the ATT&CK matrix, from phishing links to LOLBin and ransomware chains.",
		image: "/images/str8-mitre.webp",
		zoom: { src: "/images/zoom-mitre.webp", width: 1060, height: 372 },
		alt: "MITRE ATT&CK matrix with the techniques that had rule hits highlighted",
	},
	{
		id: "network",
		tab: "Network map",
		title: "Spot the risky host",
		body: "All endpoints around one control plane, marked by risk. Pick a node to open its alerts.",
		image: "/images/str8-network-map.webp",
		zoom: { src: "/images/zoom-network-map.webp", width: 1335, height: 397 },
		alt: "Network map showing endpoints connected to the str8 control plane",
	},
	{
		id: "agents",
		tab: "Agents",
		title: "Run the fleet from one list",
		body: "Approve new machines, rotate their tokens, start a scan and check that each command was carried out.",
		image: "/images/str8-agents.webp",
		zoom: { src: "/images/zoom-agents.webp", width: 1390, height: 471 },
		alt: "Agent list with operating system, status and version for each endpoint",
	},
];

/** docs/evaluasi/bench-mttr-drop-20261225.json, stats.samples, in seconds. */
export const CONTAINMENT_RUNS: readonly number[] = [
	1.21, 1.71, 1.76, 1.76, 2.06, 2.11, 2.16, 2.21, 2.26, 2.36, 2.41, 2.51, 2.66, 2.81, 2.87, 2.91,
	3.06, 3.11, 3.26, 3.67, 3.92, 4.06, 4.07, 4.07, 4.12, 4.12, 4.12, 4.17, 4.17, 4.23,
];

const INSTALL_URL =
	"https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh";

export interface CommandOption {
	id: string;
	label: string;
	command: string;
}

export const SERVER_COMMANDS: readonly CommandOption[] = [
	{ id: "local", label: "Local", command: `curl -fsSL ${INSTALL_URL} | bash` },
	{
		id: "domain",
		label: "Domain + HTTPS",
		command: `curl -fsSL ${INSTALL_URL} | sudo bash -s -- --domain str8.yourcompany.com`,
	},
	{
		id: "telegram",
		label: "With Telegram",
		command: `curl -fsSL ${INSTALL_URL} | sudo bash -s -- --domain str8.yourcompany.com --with-telegram`,
	},
];

export const ENDPOINT_COMMAND =
	"curl -sSL https://str8.yourcompany.com/api/enroll/script/linux | sudo bash";
