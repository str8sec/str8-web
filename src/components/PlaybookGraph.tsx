import type { CSSProperties } from "react";
import {
	EDGES,
	NODES,
	STAGE,
	type Decision,
	type Layout,
	type Sample,
	edgePath,
	edgeProgress,
	nodeState,
} from "../lib/playbook.ts";
import { NodeIcon } from "./NodeIcon.tsx";

interface PlaybookGraphProps {
	sample: Sample | null;
	time: number;
	decision: Decision;
	layout: Layout;
}

export function PlaybookGraph({ sample, time, decision, layout }: PlaybookGraphProps) {
	const { w, h } = STAGE[layout];
	const wires = EDGES.map((edge) => ({
		edge,
		key: `${edge.from}-${edge.to}`,
		d: edgePath(edge, layout),
	}));
	return (
		<div
			className="graph"
			data-layout={layout}
			style={{ "--stage-w": w, "--stage-h": h } as CSSProperties}
			role="img"
			aria-label="The str8 malware playbook: the agent sends a hash through a noise filter and a verdict cache, four threat feeds feed a confidence check, and the file is quarantined, sent to an analyst or logged. The AI explanation and the Telegram report come afterwards."
		>
			<svg className="graph-wires" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
				{wires.map(({ key, d, edge }) => (
					<path key={key} d={d} className="wire" data-bypass={edge.bypass ? "" : undefined} />
				))}
				{wires.map(({ key, d, edge }) => {
					const progress = edgeProgress(sample, edge, time);
					if (progress === 0) return null;
					return (
						<path
							key={key}
							d={d}
							className="wire-live"
							pathLength={1}
							strokeDashoffset={1 - progress}
						/>
					);
				})}
			</svg>
			{NODES.map((node) => {
				const state = nodeState(sample, node.id, time, decision);
				const at = node[layout];
				return (
					<div
						key={node.id}
						className="node"
						data-id={node.id}
						data-phase={state.phase}
						data-tone={state.tone}
						style={{ "--x": at.x, "--y": at.y, "--size": node.size } as CSSProperties}
					>
						<div className="node-box">
							<NodeIcon id={node.id} />
						</div>
						<div className="node-label">{node.label}</div>
						<div className="node-result">{state.result}</div>
					</div>
				);
			})}
		</div>
	);
}
