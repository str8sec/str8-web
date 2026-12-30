/**
 * The hero graph, taken from soar-flow-workflows/deteksi-malware.json.
 * Everything on screen is derived from one number (seconds since the file landed),
 * so a run can be replayed, frozen or tested without touching the DOM.
 */

export type NodeId =
	| "agent"
	| "filter"
	| "cache"
	| "vt"
	| "mb"
	| "misp"
	| "otx"
	| "conf"
	| "lock"
	| "ask"
	| "log"
	| "ai"
	| "report";

export type Tone = "plain" | "bad" | "unsure" | "good";
export type SampleId = "invoice" | "helper" | "photo";
export type Decision = "none" | "locked" | "ignored";
export type Layout = "wide" | "tall";

export interface GraphNode {
	id: NodeId;
	label: string;
	size: number;
	wide: { x: number; y: number };
	tall: { x: number; y: number };
}

export const STAGE = {
	wide: { w: 1200, h: 424 },
	tall: { w: 340, h: 640 },
} as const;

export const NODES: readonly GraphNode[] = [
	{ id: "agent", label: "soar-agent", size: 64, wide: { x: 60, y: 204 }, tall: { x: 58, y: 40 } },
	{
		id: "filter",
		label: "Noise filter",
		size: 64,
		wide: { x: 205, y: 204 },
		tall: { x: 163, y: 40 },
	},
	{
		id: "cache",
		label: "Verdict cache",
		size: 64,
		wide: { x: 350, y: 204 },
		tall: { x: 268, y: 40 },
	},
	{ id: "vt", label: "VirusTotal", size: 52, wide: { x: 530, y: 60 }, tall: { x: 46, y: 186 } },
	{
		id: "mb",
		label: "MalwareBazaar",
		size: 52,
		wide: { x: 530, y: 156 },
		tall: { x: 124, y: 186 },
	},
	{ id: "misp", label: "MISP", size: 52, wide: { x: 530, y: 252 }, tall: { x: 202, y: 186 } },
	{ id: "otx", label: "OTX", size: 52, wide: { x: 530, y: 348 }, tall: { x: 280, y: 186 } },
	{ id: "conf", label: "Confidence", size: 64, wide: { x: 712, y: 204 }, tall: { x: 163, y: 322 } },
	{ id: "lock", label: "Quarantine", size: 64, wide: { x: 880, y: 84 }, tall: { x: 58, y: 454 } },
	{ id: "ask", label: "Ask analyst", size: 64, wide: { x: 880, y: 204 }, tall: { x: 163, y: 454 } },
	{ id: "log", label: "Log only", size: 64, wide: { x: 880, y: 324 }, tall: { x: 268, y: 454 } },
	{ id: "ai", label: "AI explains", size: 64, wide: { x: 1022, y: 144 }, tall: { x: 110, y: 582 } },
	{
		id: "report",
		label: "Telegram",
		size: 64,
		wide: { x: 1145, y: 144 },
		tall: { x: 216, y: 582 },
	},
];

export interface GraphEdge {
	from: NodeId;
	to: NodeId;
	/** The cache-hit wire skips the feeds. */
	bypass?: boolean;
}

const FEEDS = ["vt", "mb", "misp", "otx"] as const;

export const EDGES: readonly GraphEdge[] = [
	{ from: "agent", to: "filter" },
	{ from: "filter", to: "cache" },
	...FEEDS.map((to): GraphEdge => ({ from: "cache", to })),
	...FEEDS.map((from): GraphEdge => ({ from, to: "conf" })),
	{ from: "cache", to: "conf", bypass: true },
	{ from: "conf", to: "lock" },
	{ from: "conf", to: "ask" },
	{ from: "conf", to: "log" },
	{ from: "lock", to: "ai" },
	{ from: "ask", to: "ai" },
	{ from: "ai", to: "report" },
];

interface Step {
	start: number;
	end: number;
	/** Second line under the node once the step is finished. */
	result: string;
	tone?: Tone;
}

export interface Sample {
	id: SampleId;
	file: string;
	hint: string;
	/** Seconds at which the file is dealt with: locked, queued or logged. */
	settledAt: number;
	duration: number;
	steps: Partial<Record<NodeId, Step>>;
}

/** Mean of 30 measured runs, split where the agent log splits it (1.03 s + 1.97 s). */
export const MEAN_CONTAINMENT_S = 3;
export const AGENT_SEND_S = 1.03;

const INTAKE = {
	agent: { start: 0, end: AGENT_SEND_S, result: "hash sent" },
	filter: { start: 1.1, end: 1.24, result: "kept" },
} as const;

export const SAMPLES: Record<SampleId, Sample> = {
	invoice: {
		id: "invoice",
		file: "invoice_2026.pdf.exe",
		hint: "known malware",
		settledAt: MEAN_CONTAINMENT_S,
		duration: 5,
		steps: {
			...INTAKE,
			cache: { start: 1.32, end: 1.44, result: "not cached" },
			vt: { start: 1.56, end: 1.95, result: "64 of 71", tone: "bad" },
			mb: { start: 1.56, end: 1.82, result: "match", tone: "bad" },
			misp: { start: 1.56, end: 1.7, result: "no match" },
			otx: { start: 1.56, end: 2.08, result: "3 pulses", tone: "bad" },
			conf: { start: 2.2, end: 2.4, result: "critical", tone: "bad" },
			lock: { start: 2.5, end: MEAN_CONTAINMENT_S, result: "locked", tone: "good" },
			ai: { start: 3.3, end: 4.3, result: "T1036.007" },
			report: { start: 4.5, end: 5, result: "reported" },
		},
	},
	helper: {
		id: "helper",
		file: "backup-helper.exe",
		hint: "never seen before",
		settledAt: 2.9,
		duration: 5,
		steps: {
			...INTAKE,
			cache: { start: 1.32, end: 1.44, result: "not cached" },
			vt: { start: 1.56, end: 1.95, result: "unknown", tone: "unsure" },
			mb: { start: 1.56, end: 1.82, result: "no match" },
			misp: { start: 1.56, end: 1.7, result: "no match" },
			otx: { start: 1.56, end: 2.08, result: "no pulses" },
			conf: { start: 2.2, end: 2.4, result: "unsure", tone: "unsure" },
			ask: { start: 2.5, end: 2.9, result: "waiting", tone: "unsure" },
			ai: { start: 3.2, end: 4.3, result: "context ready" },
			report: { start: 4.5, end: 5, result: "asked you", tone: "unsure" },
		},
	},
	photo: {
		id: "photo",
		file: "team-photo.jpg",
		hint: "known clean",
		settledAt: 2.5,
		duration: 2.5,
		steps: {
			...INTAKE,
			cache: { start: 1.32, end: 1.44, result: "clean, 24 h", tone: "good" },
			conf: { start: 1.85, end: 2.02, result: "benign", tone: "good" },
			log: { start: 2.2, end: 2.5, result: "no alert", tone: "good" },
		},
	},
};

export type NodePhase = "idle" | "active" | "done";
export interface NodeState {
	phase: NodePhase;
	tone: Tone;
	result: string;
}

const IDLE: NodeState = { phase: "idle", tone: "plain", result: "" };

export function nodeState(
	sample: Sample | null,
	id: NodeId,
	t: number,
	decision: Decision = "none",
): NodeState {
	if (!sample) return IDLE;
	const finished = t >= sample.duration;
	if (finished && decision === "locked" && id === "lock") {
		return { phase: "done", tone: "good", result: "locked" };
	}
	if (finished && decision !== "none" && id === "ask") {
		return { phase: "done", tone: "plain", result: "answered" };
	}
	const step = sample.steps[id];
	if (!step || t < step.start) return IDLE;
	if (t < step.end) return { phase: "active", tone: "plain", result: "" };
	return { phase: "done", tone: step.tone ?? "plain", result: step.result };
}

/** 0 = the wire is dark, 1 = the signal has reached the far end. */
export function edgeProgress(sample: Sample | null, edge: GraphEdge, t: number): number {
	const from = sample?.steps[edge.from];
	const to = sample?.steps[edge.to];
	if (!sample || !from || !to) return 0;
	// A cache hit goes round the feeds; a miss goes through them.
	if (edge.bypass && sample.steps.vt) return 0;
	return Math.min(1, Math.max(0, (t - from.end) / Math.max(0.01, to.start - from.end)));
}

const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
const TAN60 = 1.732;
/** Room for the two label lines under a node in the tall layout. */
const TALL_LABEL = 38;

/**
 * Wires run straight and turn only at the 60 degree angle of the str8 mark.
 * No curves: that is the one thing separating this canvas from every other node editor.
 */
export function edgePath(edge: GraphEdge, layout: Layout): string {
	const a = NODE_BY_ID.get(edge.from);
	const b = NODE_BY_ID.get(edge.to);
	if (!a || !b) return "";
	const p = a[layout];
	const q = b[layout];
	const ra = a.size / 2;
	const rb = b.size / 2;

	if (edge.bypass) {
		return layout === "wide"
			? `M${p.x} ${p.y - ra}V32L${p.x + 11} 12H${q.x - 11}L${q.x} 32V${q.y - rb}`
			: `M${p.x + ra} ${p.y}H318L330 60V${q.y - 20}L318 ${q.y}H${q.x + rb}`;
	}

	if (layout === "wide" || p.y === q.y) {
		const x1 = p.x + ra;
		const x2 = q.x - rb;
		const run = Math.min(Math.abs(q.y - p.y) / TAN60, x2 - x1 - 12);
		const lead = (x2 - x1 - run) / 2;
		return `M${x1} ${p.y}H${x1 + lead}L${x1 + lead + run} ${q.y}H${x2}`;
	}

	const y1 = p.y + ra + TALL_LABEL;
	const y2 = q.y - rb;
	const run = Math.min(Math.abs(q.x - p.x) * TAN60, y2 - y1 - 10);
	const lead = (y2 - y1 - run) / 2;
	return `M${p.x} ${y1}V${y1 + lead}L${q.x} ${y1 + lead + run}V${y2}`;
}
