import { useState } from "react";
import { WUI_TABS } from "../data/content.ts";
import { OuiIcon } from "./OuiIcon.tsx";

export function WuiShowcase() {
	const [activeId, setActiveId] = useState(WUI_TABS[0].id);
	const active = WUI_TABS.find((t) => t.id === activeId) ?? WUI_TABS[0];

	return (
		<div className="overflow-hidden rounded-xl border border-[#D3DAE6] bg-white shadow-[0_18px_50px_-20px_rgba(14,19,27,0.22)]">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D3DAE6] bg-[#F5F7FA] px-4 py-2.5">
				<div className="flex items-center gap-2">
					<span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
				</div>
				<div className="flex items-center gap-1.5 rounded-md border border-[#D3DAE6] bg-white px-3 py-1 font-mono text-[12px] text-[#535966]">
					<OuiIcon type="lock" size={12} className="text-[#017D73]" />
					<span>https://acme.str8sec.id{active.path}</span>
				</div>
				<span className="hidden font-mono text-[11px] font-medium text-[#017D73] sm:inline">
					LIVE WUI PREVIEW
				</span>
			</div>

			<div
				className="flex gap-1 overflow-x-auto border-b border-[#D3DAE6] bg-white px-3 py-2"
				role="tablist"
				aria-label="str8 Web UI modules"
			>
				{WUI_TABS.map((tab) => {
					const isActive = tab.id === active.id;
					return (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveId(tab.id)}
							className={`shrink-0 rounded-md px-3 py-1.5 text-[12px] font-medium transition ${
								isActive
									? "bg-[#0E131B] text-white"
									: "text-[#535966] hover:bg-[#F5F7FA] hover:text-[#1A1C21]"
							}`}
						>
							{tab.label}
						</button>
					);
				})}
			</div>

			<div className="bg-[#F5F7FA] p-2 sm:p-3">
				<img
					src={active.image}
					alt={`str8 WUI - ${active.label}`}
					className="block h-auto w-full rounded-lg border border-[#D3DAE6] bg-white"
				/>
			</div>

			<div className="flex flex-col justify-between gap-2 border-t border-[#D3DAE6] bg-white px-4 py-3 sm:flex-row sm:items-center">
				<p className="text-[13px] text-[#535966]">{active.caption}</p>
				<span className="shrink-0 font-mono text-[11px] text-[#8A94A6]">
					Module: {active.label}
				</span>
			</div>
		</div>
	);
}
