import { PIPELINE_STAGES } from "../data/content.ts";

export function PipelineStrip() {
	return (
		<section id="pipeline" className="w-full" aria-labelledby="pipeline-heading">
			<div className="grid grid-cols-1 lg:grid-cols-4 gap-0">
				{PIPELINE_STAGES.map((stage, idx) => (
					<div
						key={stage.id}
						className="pipeline-field"
						style={{ backgroundColor: stage.fieldBg, color: stage.fieldInk }}
					>
						<div className="min-h-[2.75rem]">
							{idx === 0 && (
								<h2
									id="pipeline-heading"
									className="text-[clamp(1.625rem,2vw,2rem)] font-bold leading-[1.05] tracking-[-0.02em]"
								>
									How str8
									<br />
									responds
								</h2>
							)}
						</div>

						<div className="my-6 lg:my-0 reveal-block">
							<div data-ui="incident-card" aria-label={`Incident INC-4091 stage: ${stage.badgeText}`}>
								<div className="ic-head">
									<span className="tabular-nums text-[#0F141D]">INC-4091</span>
									<span
										className="ic-pill"
										style={{ backgroundColor: stage.badgeBg, color: stage.badgeInk }}
									>
										{stage.badgeText}
									</span>
								</div>
								<div className="pt-2">
									{stage.rows.map((row) => (
										<div key={row.label} className="ic-row tabular-nums">
											<span className="text-[#4B5565]">{row.label}</span>
											<span className="font-semibold text-[#0F141D] text-right">{row.value}</span>
										</div>
									))}
								</div>
								<div className="mt-3 pt-2.5 text-[13px] font-medium text-[#005EA6]">
									{stage.footerStat}
								</div>
							</div>
						</div>

						<p className="text-[clamp(1.375rem,1.9vw,1.875rem)] font-medium leading-[1.12] tracking-[-0.02em] whitespace-pre-line">
							{stage.clause}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
