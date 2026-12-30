import { describe, expect, it } from "vite-plus/test";
import { buildChain, firstBrokenEntry } from "../src/lib/auditChain.ts";
import {
	EDGES,
	MEAN_CONTAINMENT_S,
	NODES,
	SAMPLES,
	edgePath,
	edgeProgress,
	nodeState,
} from "../src/lib/playbook.ts";

describe("playbook run", () => {
	it("locks known malware at the measured mean, before the AI step starts", () => {
		const s = SAMPLES.invoice;
		expect(nodeState(s, "lock", MEAN_CONTAINMENT_S - 0.01).phase).toBe("active");
		expect(nodeState(s, "lock", MEAN_CONTAINMENT_S)).toMatchObject({ phase: "done", tone: "good" });
		expect(nodeState(s, "ai", MEAN_CONTAINMENT_S).phase).toBe("idle");
	});

	it("never locks an unknown file until the analyst says so", () => {
		const s = SAMPLES.helper;
		expect(nodeState(s, "lock", s.duration).phase).toBe("idle");
		expect(nodeState(s, "lock", s.duration, "ignored").phase).toBe("idle");
		expect(nodeState(s, "lock", s.duration, "locked").phase).toBe("done");
	});

	it("takes the bypass wire only on a cache hit", () => {
		const bypass = EDGES.find((edge) => edge.bypass);
		if (!bypass) throw new Error("bypass edge missing");
		expect(edgeProgress(SAMPLES.photo, bypass, 5)).toBe(1);
		expect(edgeProgress(SAMPLES.invoice, bypass, 5)).toBe(0);
	});

	it("only lights a node after a wire has reached it", () => {
		for (const sample of Object.values(SAMPLES)) {
			for (const node of NODES) {
				const step = sample.steps[node.id];
				if (!step || node.id === "agent") continue;
				const incoming = EDGES.filter((edge) => edge.to === node.id);
				const arrived = incoming.some((edge) => edgeProgress(sample, edge, step.start) > 0.999);
				expect(arrived, sample.id + ":" + node.id).toBe(true);
			}
		}
	});

	it("draws every wire in both layouts without curves", () => {
		for (const edge of EDGES) {
			for (const layout of ["wide", "tall"] as const) {
				expect(edgePath(edge, layout)).toMatch(/^M[\d. HVL-]+$/);
			}
		}
	});
});

describe("audit chain", () => {
	const rows = [
		{
			ts: "2026-12-09T14:52:56",
			actor: "soar-agent",
			role: "system",
			action: "quarantine",
			target: "invoice_2026.pdf.exe",
			status: "ok",
			ip: "",
			detail: "auto",
		},
		{
			ts: "2026-12-09T15:10:02",
			actor: "dewi",
			role: "analyst",
			action: "restore",
			target: "payroll.xlsx",
			status: "ok",
			ip: "10.0.0.7",
			detail: "false positive",
		},
	];

	it("matches the hash str8's Python control plane produces", async () => {
		const chain = await buildChain(rows);
		expect(chain[1]?.entryHash).toBe(
			"652898b9f72ea344069165a43b95867ff045b418e3979fc7eea388df173496b0",
		);
	});

	it("finds the first edited entry", async () => {
		const chain = await buildChain(rows);
		expect(await firstBrokenEntry(chain)).toBe(-1);
		expect(
			await firstBrokenEntry(chain.map((e, i) => (i === 0 ? { ...e, actor: "nobody" } : e))),
		).toBe(0);
	});
});
