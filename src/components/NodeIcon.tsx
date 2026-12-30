import type { ReactNode } from "react";
import type { NodeId } from "../lib/playbook.ts";
import { BrandIcon } from "./BrandIcon.tsx";

const STROKES: Partial<Record<NodeId, ReactNode>> = {
	agent: (
		<>
			<rect x="6.5" y="6.5" width="11" height="11" rx="1" />
			<path d="M10 3v3.5M14 3v3.5M10 17.5V21M14 17.5V21M3 10h3.5M3 14h3.5M17.5 10H21M17.5 14H21M10 12h4" />
		</>
	),
	filter: <path d="M3.5 5h17L14 12.7V19l-4 1.8v-8.1L3.5 5Z" />,
	cache: (
		<>
			<ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
			<path d="M4.500 6v12c0 1.550 3.360 2.800 7.500 2.800s7.500-1.250 7.500-2.800V6M4.500 12c0 1.550 3.360 2.800 7.500 2.800s7.500-1.250 7.500-2.800" />
		</>
	),
	conf: (
		<>
			<path d="M12 4v16.500M7.500 20.500h9M4.500 7.500 12 6l7.500 1.500" />
			<path d="M4.500 7.500 2 14h5L4.500 7.500ZM19.500 7.500 17 14h5l-2.500-6.500Z" />
		</>
	),
	lock: (
		<>
			<rect x="4.500" y="10.500" width="15" height="10" rx="1" />
			<path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.200v2.600" />
		</>
	),
	ask: (
		<>
			<circle cx="12" cy="8" r="4" />
			<path d="M4 20.500c.7-4 3.900-6 8-6s7.300 2 8 6" />
		</>
	),
	log: (
		<path d="M5 3.500h9.500L19 8v12.500H5v-17ZM14 3.500V8.500h5M8.500 12.500h7M8.500 16.500h7" />
	),
	ai: <path d="M4 4.500h16v11.500h-8L7.500 20v-4H4V4.500ZM8 8.500h8M8 12h5" />,
};

const MONOGRAMS: Partial<Record<NodeId, string>> = { mb: "MB", misp: "MISP", otx: "OTX" };

export function NodeIcon({ id }: { id: NodeId }) {
	if (id === "vt") return <BrandIcon name="virustotal" className="node-icon" />;
	if (id === "report") return <BrandIcon name="telegram" className="node-icon" />;
	const monogram = MONOGRAMS[id];
	if (monogram) return <span className="node-monogram">{monogram}</span>;
	return (
		<svg
			viewBox="0 0 24 24"
			className="node-icon"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.6"
			strokeLinejoin="round"
			strokeLinecap="round"
			aria-hidden="true"
		>
			{STROKES[id]}
		</svg>
	);
}
