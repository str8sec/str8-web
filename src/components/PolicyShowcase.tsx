import { useState } from "react";
import { POLICY_MODES } from "../data/content.ts";

export function PolicyShowcase() {
	const [mode, setMode] = useState<"auto" | "hitl">("auto");
	const current = POLICY_MODES[mode];

	return (
		<section
			id="response"
			className="policy-stage relative min-h-[82svh] w-full flex flex-col justify-between"
			style={{ backgroundColor: current.bg, color: current.ink }}
			aria-labelledby="policy-heading"
		>
			<div className="page-gutter pt-16 sm:pt-20 md:pt-24 max-w-[540px] reveal-block">
				<h2 id="policy-heading" className="section-h2">
					{current.heading}
				</h2>
				<p
					className="mt-5 text-[17px] sm:text-[18px] leading-relaxed"
					style={{ color: current.mutedInk }}
				>
					{current.sentence}
				</p>
				<div className="mt-6 space-y-1 text-[14px] font-medium tabular-nums" style={{ color: current.ink }}>
					<p>{current.statusLine}</p>
					<p style={{ color: current.mutedInk }}>{current.detail}</p>
				</div>
			</div>

			<div className="mt-14 flex justify-start md:justify-end pl-5 sm:pl-10 md:pl-0 md:pr-0 md:-mr-[5vw] -mb-4 sm:-mb-6">
				<div data-ui="policy-switch" role="group" aria-label="Response execution policy">
					<div className="ps-meta">
						<span>Execution mode</span>
						<span>Toggle policy</span>
					</div>
					<div className="ps-track">
						<button
							type="button"
							className="ps-option cursor-pointer"
							aria-pressed={mode === "auto"}
							onClick={() => setMode("auto")}
						>
							<span className="ps-title">{POLICY_MODES.auto.label}</span>
							<span className="ps-sub">{POLICY_MODES.auto.shortSub}</span>
						</button>
						<button
							type="button"
							className="ps-option cursor-pointer"
							aria-pressed={mode === "hitl"}
							onClick={() => setMode("hitl")}
						>
							<span className="ps-title">{POLICY_MODES.hitl.label}</span>
							<span className="ps-sub">{POLICY_MODES.hitl.shortSub}</span>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
