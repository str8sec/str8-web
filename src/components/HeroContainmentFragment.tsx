import { useState } from "react";
import { HERO_INCIDENTS } from "../data/content.ts";
import { OuiIcon } from "./OuiIcon.tsx";

export function HeroContainmentFragment() {
	const [selectedId, setSelectedId] = useState<string>(HERO_INCIDENTS[0].id);
	const [containedIds, setContainedIds] = useState<Record<string, boolean>>({});

	const activeIncident =
		HERO_INCIDENTS.find((item) => item.id === selectedId) ?? HERO_INCIDENTS[0];
	const isContained = Boolean(containedIds[activeIncident.id]);
	const containedCount = Object.values(containedIds).filter(Boolean).length;

	function toggleContainment(id: string) {
		setContainedIds((prev) => ({
			...prev,
			[id]: !prev[id],
		}));
	}

	return (
		<div
			data-ui="hero-containment"
			className="shutter-inner w-full max-w-[640px]"
			aria-label="Interactive str8 containment queue"
		>
			<div className="hc-header">
				<div className="flex items-center gap-2 font-semibold text-[#0F141D]">
					<OuiIcon type="securityApp" size={15} className="text-[#005EA6]" />
					<span>Containment queue</span>
				</div>
				<div className="flex items-center gap-3 text-[13px] font-medium text-[#4B5565] tabular-nums">
					<span>{HERO_INCIDENTS.length - containedCount} open</span>
					<span>{containedCount} contained</span>
				</div>
			</div>

			<div role="list" aria-label="Active incidents">
				{HERO_INCIDENTS.map((item) => {
					const rowContained = Boolean(containedIds[item.id]);
					const selected = item.id === activeIncident.id;
					return (
						<div key={item.id} className="hc-row" data-selected={selected ? "true" : "false"} role="listitem">
							<button
								type="button"
								className="hc-row-btn cursor-pointer"
								aria-pressed={selected}
								onClick={() => setSelectedId(item.id)}
							>
								<div className="min-w-0">
									<div className="flex flex-wrap items-center gap-2">
										<span
											className={`hc-badge ${
												rowContained
													? "hc-badge-contained"
													: item.severity === "CRITICAL"
														? "hc-badge-critical"
														: "hc-badge-high"
											}`}
										>
											{rowContained ? "CONTAINED" : item.severity}
										</span>
										<span className="truncate font-semibold text-[#0F141D]">{item.title}</span>
									</div>
									<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-[#4B5565] tabular-nums">
										<span>{item.id}</span>
										<span>{item.host}</span>
										<span>{item.source}</span>
										<span>{item.mitre}</span>
									</div>
								</div>
								<span className="text-[13px] font-medium text-[#005EA6] tabular-nums whitespace-nowrap">
									{rowContained ? `${item.ackMs} ms ACK` : item.confidence}
								</span>
							</button>
						</div>
					);
				})}
			</div>

			<div className="hc-detail">
				<div className="flex flex-wrap items-start justify-between gap-3">
					<div className="min-w-0 flex-1">
						<div className="text-[14px] font-semibold text-[#0F141D]">
							{activeIncident.feeds} · {activeIncident.confidence} AI confidence
						</div>
						<p className="mt-1 text-[13.5px] leading-relaxed text-[#343C4A]">
							{activeIncident.summary}
						</p>
						<div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#4B5565] tabular-nums">
							<span>
								Hash <code>{activeIncident.hashPrefix}</code>
							</span>
							{isContained && (
								<span className="font-medium text-[#01635B]">
									Audit <code>{activeIncident.auditHash}</code>
								</span>
							)}
						</div>
					</div>
				</div>

				<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
					<div className="text-[13px] font-medium text-[#343C4A]">
						{isContained ? activeIncident.containedLabel : "Awaiting response trigger"}
					</div>
					<button
						type="button"
						onClick={() => toggleContainment(activeIncident.id)}
						className={`hc-action-btn cursor-pointer ${
							isContained
								? "bg-[#E6ECF4] text-[#0F141D] hover:bg-[#D5DFEC]"
								: "bg-[#005EA6] text-white hover:bg-[#004B86]"
						}`}
					>
						{isContained ? (
							<>
								<OuiIcon type="check" size={14} />
								<span>{activeIncident.restoreLabel}</span>
							</>
						) : (
							<>
								<span>{activeIncident.actionLabel}</span>
								<OuiIcon type="arrowRight" size={14} />
							</>
						)}
					</button>
				</div>
			</div>
		</div>
	);
}
