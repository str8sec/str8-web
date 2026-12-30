import { useState } from "react";
import { DEPLOY_MODES, INSTALL_PRESETS } from "../data/content.ts";
import { OuiIcon } from "./OuiIcon.tsx";

interface DeployIndexSectionProps {
	onOpenLogin: (tab: "cloud" | "selfhost") => void;
}

export function DeployIndexSection({ onOpenLogin }: DeployIndexSectionProps) {
	const [selectedId, setSelectedId] = useState<"selfhost" | "cloud" | "hybrid">("cloud");
	const [presetId, setPresetId] = useState<string>(INSTALL_PRESETS[0].id);
	const [copied, setCopied] = useState(false);

	const activeMode = DEPLOY_MODES.find((mode) => mode.id === selectedId) ?? DEPLOY_MODES[1];
	const activePreset = INSTALL_PRESETS.find((p) => p.id === presetId) ?? INSTALL_PRESETS[0];

	async function handleCopyCommand() {
		try {
			await navigator.clipboard.writeText(activePreset.command);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	}

	function renderStageContent(mode: (typeof DEPLOY_MODES)[number]) {
		return (
			<div className="space-y-6">
				<div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
					<span className="text-[clamp(3.75rem,7.2vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.03em] text-[#0F141D] tabular-nums">
						{mode.figure}
					</span>
					<span className="text-[18px] font-medium text-[#4B5565]">{mode.period}</span>
				</div>

				<p className="text-[17px] sm:text-[18px] leading-relaxed text-[#263040] max-w-[46ch]">
					{mode.description}
				</p>

				{mode.id === "selfhost" && (
					<div className="space-y-3 pt-1">
						<div className="flex flex-wrap gap-2" role="group" aria-label="Install command preset">
							{INSTALL_PRESETS.map((preset) => (
								<button
									key={preset.id}
									type="button"
									onClick={() => {
										setPresetId(preset.id);
										setCopied(false);
									}}
									aria-pressed={preset.id === activePreset.id}
									className={`cursor-pointer rounded-[4px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
										preset.id === activePreset.id
											? "bg-[#0F141D] text-white"
											: "bg-[#E2E8F0] text-[#0F141D] hover:bg-[#D5DFEC]"
									}`}
								>
									{preset.label}
								</button>
							))}
						</div>
						<div className="rounded-[4px] bg-[#0F141D] p-4 text-white">
							<div className="flex items-start justify-between gap-3">
								<pre className="min-w-0 flex-1 overflow-x-auto text-[13px] leading-relaxed text-[#DCE8F6]">
									<code>{activePreset.command}</code>
								</pre>
								<button
									type="button"
									onClick={handleCopyCommand}
									className="shrink-0 cursor-pointer inline-flex items-center gap-1.5 rounded-[4px] bg-[#1F2A3A] px-2.5 py-1.5 text-[13px] font-medium text-white hover:bg-[#2C3A50] transition-colors"
									aria-label="Copy installer command"
								>
									<OuiIcon type={copied ? "check" : "copy"} size={13} />
									<span>{copied ? "Copied" : "Copy"}</span>
								</button>
							</div>
						</div>
					</div>
				)}

				<div className="flex flex-wrap items-center gap-3 pt-2">
					{mode.primaryHref ? (
						<a href={mode.primaryHref} className="btn-accent">
							<span>{mode.primaryLabel}</span>
							<OuiIcon type="arrowRight" size={14} />
						</a>
					) : (
						<button
							type="button"
							className="btn-accent cursor-pointer"
							onClick={() => mode.primaryAction && onOpenLogin(mode.primaryAction === "cloud-login" ? "cloud" : "selfhost")}
						>
							<span>{mode.primaryLabel}</span>
							<OuiIcon type="arrowRight" size={14} />
						</button>
					)}

					{mode.secondaryLabel && mode.secondaryHref && (
						<a
							href={mode.secondaryHref}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-1.5 px-2 py-2 text-[15px] font-medium text-[#0F141D] hover:text-[#005EA6] transition-colors"
						>
							<span>{mode.secondaryLabel}</span>
							<OuiIcon type="popout" size={13} />
						</a>
					)}

					{mode.secondaryLabel && mode.secondaryAction && (
						<button
							type="button"
							onClick={() =>
								onOpenLogin(mode.secondaryAction === "cloud-login" ? "cloud" : "selfhost")
							}
							className="cursor-pointer inline-flex items-center gap-1.5 px-2 py-2 text-[15px] font-medium text-[#0F141D] hover:text-[#005EA6] transition-colors"
						>
							<span>{mode.secondaryLabel}</span>
						</button>
					)}
				</div>
			</div>
		);
	}

	return (
		<section id="deploy" className="bg-[#F2F5F9] text-[#0F141D] py-20 sm:py-28" aria-labelledby="deploy-heading">
			<div className="page-gutter mx-auto max-w-[1440px]">
				<h2 id="deploy-heading" className="section-h2 mb-12 reveal-block">
					Run str8 anywhere
				</h2>

				{/* Desktop index + fixed live figure stage */}
				<div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
					<div className="lg:col-span-6 flex flex-col items-start gap-2">
						{DEPLOY_MODES.map((mode) => {
							const active = mode.id === selectedId;
							return (
								<button
									key={mode.id}
									type="button"
									onClick={() => setSelectedId(mode.id)}
									onFocus={() => setSelectedId(mode.id)}
									aria-pressed={active}
									className={`cursor-pointer flex items-center gap-4 text-left text-[clamp(2.75rem,4.6vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.025em] transition-colors ${
										active ? "text-[#0F141D]" : "text-[#7A8699] hover:text-[#334155]"
									}`}
								>
									<span
										className={`inline-block rounded-full transition-opacity ${
											active ? "bg-[#005EA6] opacity-100" : "bg-transparent opacity-0"
										}`}
										style={{ width: "0.26em", height: "0.26em" }}
										aria-hidden="true"
									/>
									<span>{mode.name}</span>
								</button>
							);
						})}
					</div>

					<div className="lg:col-span-6">{renderStageContent(activeMode)}</div>
				</div>

				{/* Mobile accordion without hairline dividers */}
				<div className="lg:hidden space-y-6">
					{DEPLOY_MODES.map((mode) => {
						const active = mode.id === selectedId;
						return (
							<div key={mode.id}>
								<button
									type="button"
									onClick={() => setSelectedId(mode.id)}
									aria-expanded={active}
									className={`w-full cursor-pointer flex items-center gap-3 text-left text-[clamp(2.125rem,8.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] transition-colors ${
										active ? "text-[#0F141D]" : "text-[#7A8699]"
									}`}
								>
									{active && (
										<span
											className="inline-block rounded-full bg-[#005EA6]"
											style={{ width: "0.28em", height: "0.28em" }}
											aria-hidden="true"
										/>
									)}
									<span>{mode.name}</span>
								</button>
								{active && <div className="mt-5 pb-4">{renderStageContent(mode)}</div>}
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
