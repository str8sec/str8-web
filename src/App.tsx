import { useState } from "react";
import { DeploySection } from "./components/DeploySection.tsx";
import { LoginModal, type LoginModalTab } from "./components/LoginModal.tsx";
import { OuiIcon } from "./components/OuiIcon.tsx";
import { WuiShowcase } from "./components/WuiShowcase.tsx";
import { ARCH_LAYERS, FOOTPRINT_METRICS, LINKS, PIPELINE_STEPS } from "./data/content.ts";

const QUICK_INSTALL_CMD =
	"curl -fsSL https://raw.githubusercontent.com/str8sec/str8/main/deploy/selfhost/install.sh | bash";

export function App() {
	const [modalOpen, setModalOpen] = useState(false);
	const [modalTab, setModalTab] = useState<LoginModalTab>("cloud");
	const [mobileNavOpen, setMobileNavOpen] = useState(false);
	const [heroCopied, setHeroCopied] = useState(false);
	const [activeStep, setActiveStep] = useState(0);

	function openLogin(tab: LoginModalTab = "cloud") {
		setModalTab(tab);
		setModalOpen(true);
		setMobileNavOpen(false);
	}

	function jumpToSelfHost() {
		document.getElementById("self-host")?.scrollIntoView({ behavior: "smooth" });
	}

	async function copyHeroCommand() {
		try {
			await navigator.clipboard.writeText(QUICK_INSTALL_CMD);
			setHeroCopied(true);
			window.setTimeout(() => setHeroCopied(false), 1800);
		} catch {
			setHeroCopied(false);
		}
	}

	const currentStep = PIPELINE_STEPS[activeStep] ?? PIPELINE_STEPS[0];

	return (
		<div className="min-h-screen bg-[#FAFBFD] text-[#1A1C21]">
			<header className="sticky top-0 z-40 border-b border-[#D3DAE6] bg-[#FAFBFD]/92 backdrop-blur-md">
				<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
					<a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="str8 home">
						<img src="/images/str8-logo-dark.png" alt="str8" className="h-7 w-auto" />
					</a>

					<nav className="hidden items-center gap-6 text-[13px] font-medium text-[#535966] md:flex">
						<a href="#product" className="transition hover:text-[#1A1C21]">
							Product
						</a>
						<a href="#pipeline" className="transition hover:text-[#1A1C21]">
							Pipeline
						</a>
						<a href="#self-host" className="transition hover:text-[#1A1C21]">
							Self-Host
						</a>
						<a href="#cloud" className="transition hover:text-[#1A1C21]">
							Cloud
						</a>
						<a href="#architecture" className="transition hover:text-[#1A1C21]">
							Architecture
						</a>
						<a
							href={LINKS.deploymentDocs}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-1 transition hover:text-[#1A1C21]"
						>
							Docs
							<OuiIcon type="popout" size={13} />
						</a>
					</nav>

					<div className="hidden items-center gap-2.5 md:flex">
						<a
							href={LINKS.github}
							target="_blank"
							rel="noreferrer"
							className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D3DAE6] bg-white px-3 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#F5F7FA]"
						>
							<OuiIcon type="github" size={15} />
							GitHub
						</a>
						<button
							type="button"
							onClick={() => openLogin("cloud")}
							className="inline-flex h-9 items-center rounded-lg border border-[#D3DAE6] bg-white px-3.5 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#F5F7FA]"
						>
							Log in
						</button>
						<a
							href="#deploy"
							className="inline-flex h-9 items-center rounded-lg bg-[#0E131B] px-3.5 text-[13px] font-medium text-white transition hover:bg-[#1E2736]"
						>
							Get Started
						</a>
					</div>

					<button
						type="button"
						onClick={() => setMobileNavOpen((prev) => !prev)}
						className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D3DAE6] bg-white text-[#1A1C21] md:hidden"
						aria-label="Toggle navigation"
					>
						{mobileNavOpen ? <OuiIcon type="cross" size={16} /> : <OuiIcon type="menu" size={16} />}
					</button>
				</div>

				{mobileNavOpen && (
					<div className="border-t border-[#D3DAE6] bg-white px-5 py-4 md:hidden">
						<div className="flex flex-col gap-3 text-[14px] font-medium text-[#535966]">
							<a href="#product" onClick={() => setMobileNavOpen(false)}>
								Product
							</a>
							<a href="#pipeline" onClick={() => setMobileNavOpen(false)}>
								Pipeline
							</a>
							<a href="#self-host" onClick={() => setMobileNavOpen(false)}>
								Self-Host
							</a>
							<a href="#cloud" onClick={() => setMobileNavOpen(false)}>
								Cloud
							</a>
							<a href="#architecture" onClick={() => setMobileNavOpen(false)}>
								Architecture
							</a>
							<a href={LINKS.deploymentDocs} target="_blank" rel="noreferrer">
								Docs
							</a>
							<div className="mt-2 flex flex-col gap-2 border-t border-[#D3DAE6] pt-3">
								<button
									type="button"
									onClick={() => openLogin("cloud")}
									className="w-full rounded-lg border border-[#D3DAE6] py-2.5 text-[13px] font-medium text-[#1A1C21]"
								>
									Log in
								</button>
								<a
									href="#deploy"
									onClick={() => setMobileNavOpen(false)}
									className="w-full rounded-lg bg-[#0E131B] py-2.5 text-center text-[13px] font-medium text-white"
								>
									Get Started
								</a>
							</div>
						</div>
					</div>
				)}
			</header>

			<main id="top">
				<section id="product" className="tech-grid-bg border-b border-[#D3DAE6] pb-20 pt-14 lg:pb-24 lg:pt-20">
					<div className="mx-auto max-w-6xl px-5 sm:px-8">
						<div className="max-w-3xl">
							<a
								href={LINKS.release}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 rounded-md border border-[#D3DAE6] bg-white px-3 py-1 font-mono text-[12px] font-medium text-[#343741] transition hover:border-[#2A7EFB]"
							>
								<span className="h-2 w-2 rounded-full bg-[#017D73]" />
								<span>v1.3.0</span>
								<span className="text-[#8A94A6]">/</span>
								<span>Open-Source GPL-2.0</span>
								<span className="text-[#8A94A6]">/</span>
								<span>Native Rust Core</span>
							</a>

							<h1 className="mt-6 text-[40px] font-bold leading-[1.05] text-[#1A1C21] sm:text-[56px] lg:text-[64px]">
								Autonomous AI threat response. Self-hosted or cloud.
							</h1>

							<p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#535966] sm:text-[18px]">
								Endpoint detection, multi-source threat intel consensus, AI-driven triage, and
								Human-in-the-Loop containment across Linux, Windows, and macOS. Only file metadata
								and SHA-256 hashes leave the endpoint.
							</p>

							<div className="mt-8 flex flex-wrap items-center gap-3">
								<button
									type="button"
									onClick={() => openLogin("cloud")}
									className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2A7EFB] px-5 text-[14px] font-medium text-white transition hover:bg-[#006BB4]"
								>
									Start on str8 Cloud
									<OuiIcon type="arrowRight" size={14} />
								</button>
								<a
									href="#self-host"
									className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#D3DAE6] bg-white px-5 text-[14px] font-medium text-[#1A1C21] transition hover:bg-[#F5F7FA]"
								>
									Self-Host Free
								</a>
							</div>

							<div className="mt-6 flex max-w-2xl items-center justify-between gap-3 rounded-lg border border-[#253041] bg-[#0E131B] px-3.5 py-2.5 text-[#E2E8F0]">
								<div className="flex min-w-0 items-center gap-2.5 overflow-x-auto font-mono text-[12px]">
									<OuiIcon type="console" size={15} className="text-[#60A5FA]" />
									<code className="whitespace-nowrap">{QUICK_INSTALL_CMD}</code>
								</div>
								<button
									type="button"
									onClick={copyHeroCommand}
									className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#334155] bg-[#151C27] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition hover:border-[#2A7EFB]"
								>
									{heroCopied ? (
										<OuiIcon type="check" size={13} className="text-[#34D399]" />
									) : (
										<OuiIcon type="copy" size={13} />
									)}
									{heroCopied ? "Copied" : "Copy"}
								</button>
							</div>
						</div>

						<div className="mt-12">
							<WuiShowcase />
						</div>
					</div>
				</section>

				<section className="border-b border-[#D3DAE6] bg-white">
					<div className="mx-auto grid max-w-6xl divide-y divide-[#D3DAE6] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
						{FOOTPRINT_METRICS.map((item) => (
							<div key={item.label} className="py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
								<p className="font-mono text-[28px] font-semibold tracking-tight text-[#1A1C21]">
									{item.value}
								</p>
								<p className="mt-1 text-[14px] font-semibold text-[#1A1C21]">{item.label}</p>
								<p className="mt-1.5 text-[13px] leading-relaxed text-[#535966]">{item.detail}</p>
							</div>
						))}
					</div>
				</section>

				<section id="pipeline" className="dark-grid-bg bg-[#0E131B] py-20 text-white lg:py-24">
					<div className="mx-auto max-w-6xl px-5 sm:px-8">
						<div className="max-w-2xl">
							<p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
								End-to-End Pipeline
							</p>
							<h2 className="mt-2.5 text-[32px] font-bold leading-[1.12] text-white sm:text-[40px]">
								From file event to audited containment.
							</h2>
							<p className="mt-3 text-[16px] leading-relaxed text-[#94A3B8]">
								Every alert passes deterministic pre-filters, multi-source reputation consensus,
								and AI triage before any autonomous or human-approved action executes.
							</p>
						</div>

						<div className="mt-10 grid gap-6 lg:grid-cols-12">
							<div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
								{PIPELINE_STEPS.map((item, idx) => {
									const isSelected = idx === activeStep;
									return (
										<button
											key={item.step}
											type="button"
											onClick={() => setActiveStep(idx)}
											className={`rounded-xl border p-4 text-left transition ${
												isSelected
													? "border-[#2A7EFB] bg-[#151C27]"
													: "border-[#253041] bg-[#0E131B]/70 hover:border-[#3B4B63]"
											}`}
										>
											<div className="flex items-center justify-between gap-2">
												<span className="font-mono text-[12px] font-semibold text-[#60A5FA]">
													STEP {item.step}
												</span>
												<span className="font-mono text-[11px] text-[#94A3B8]">
													{item.component}
												</span>
											</div>
											<h3 className="mt-2 text-[16px] font-semibold text-white">{item.title}</h3>
											<p className="mt-1.5 text-[13px] leading-relaxed text-[#94A3B8]">
												{item.summary}
											</p>
										</button>
									);
								})}
							</div>

							<div className="flex flex-col justify-between rounded-xl border border-[#253041] bg-[#151C27] p-6 lg:col-span-5">
								<div>
									<p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
										Stage {currentStep.step} / {currentStep.component}
									</p>
									<h3 className="mt-3 text-[26px] font-semibold text-white">{currentStep.title}</h3>
									<p className="mt-3 text-[15px] leading-relaxed text-[#CBD5E1]">
										{currentStep.summary}
									</p>
									<div className="mt-5 rounded-lg border border-[#253041] bg-[#0E131B] p-4">
										<p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
											Operational Detail
										</p>
										<p className="mt-2 text-[13px] leading-relaxed text-[#E2E8F0]">
											{currentStep.detail}
										</p>
									</div>
								</div>

								<div className="mt-6 flex items-center gap-2 border-t border-[#253041] pt-4 text-[12px] text-[#94A3B8]">
									<OuiIcon type="securitySignalDetected" size={16} className="text-[#34D399]" />
									<span>Zero raw file uploads. Hash-chained audit trail across all actions.</span>
								</div>
							</div>
						</div>
					</div>
				</section>

				<DeploySection onOpenCloudLogin={() => openLogin("cloud")} />

				<section id="architecture" className="border-t border-[#D3DAE6] bg-[#F5F7FA] py-20 lg:py-24">
					<div className="mx-auto max-w-6xl px-5 sm:px-8">
						<div className="grid gap-10 lg:grid-cols-12 lg:items-end">
							<div className="lg:col-span-7">
								<p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#006BB4]">
									Architecture & Ecosystem
								</p>
								<h2 className="mt-2.5 text-[32px] font-bold leading-[1.12] text-[#1A1C21] sm:text-[40px]">
									Four modular layers, zero black boxes.
								</h2>
								<p className="mt-3 text-[16px] leading-relaxed text-[#535966]">
									Run the full native Rust core out of the box, or keep hybrid compatibility with
									existing Wazuh and n8n deployments.
								</p>
							</div>
							<div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
								<a
									href={LINKS.architectureDocs}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center gap-1.5 rounded-lg border border-[#D3DAE6] bg-white px-4 py-2 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#FAFBFD]"
								>
									Architecture Docs
									<OuiIcon type="popout" size={14} className="text-[#535966]" />
								</a>
								<a
									href={LINKS.threatModelDocs}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center gap-1.5 rounded-lg border border-[#D3DAE6] bg-white px-4 py-2 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#FAFBFD]"
								>
									Threat Model
									<OuiIcon type="popout" size={14} className="text-[#535966]" />
								</a>
							</div>
						</div>

						<div className="mt-10 overflow-hidden rounded-xl border border-[#D3DAE6] bg-white p-3 sm:p-5">
							<img
								src="/images/arsitektur-soar.png"
								alt="str8 four-layer SOAR architecture diagram"
								className="mx-auto block h-auto w-full rounded-lg"
							/>
						</div>

						<div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
							{ARCH_LAYERS.map((layer) => (
								<div key={layer.layer} className="rounded-xl border border-[#D3DAE6] bg-white p-5">
									<p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#006BB4]">
										{layer.layer}
									</p>
									<h3 className="mt-1.5 text-[17px] font-semibold text-[#1A1C21]">{layer.title}</h3>
									<ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#535966]">
										{layer.items.map((entry) => (
											<li key={entry} className="flex items-start gap-2">
												<span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2A7EFB]" />
												<span>{entry}</span>
											</li>
										))}
									</ul>
								</div>
							))}
						</div>

						<div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-[#D3DAE6] bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
							<div className="flex items-start gap-4">
								<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#017D73]/10 text-[#017D73]">
									<OuiIcon type="securityApp" size={22} />
								</span>
								<div>
									<h3 className="text-[19px] font-semibold text-[#1A1C21]">
										Native MCP Server for External AI Agents
									</h3>
									<p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[#535966]">
										Connect Antigravity, Claude Code, Codex, Cursor, or OpenCode using{" "}
										<code className="font-mono text-[13px] text-[#1A1C21]">
											scripts/soar_mcp_server.py
										</code>{" "}
										(JSON-RPC 2.0 over stdio) with dual-channel 2FA-gated scoped API keys:{" "}
										<code className="font-mono text-[12px] text-[#006BB4]">read:fleet</code>,{" "}
										<code className="font-mono text-[12px] text-[#006BB4]">read:intel</code>, and{" "}
										<code className="font-mono text-[12px] text-[#006BB4]">write:actions</code>.
									</p>
								</div>
							</div>
							<a
								href={LINKS.github}
								target="_blank"
								rel="noreferrer"
								className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#D3DAE6] bg-[#FAFBFD] px-4 py-2.5 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#F5F7FA]"
							>
								Explore MCP Server
								<OuiIcon type="popout" size={14} className="text-[#535966]" />
							</a>
						</div>
					</div>
				</section>
			</main>

			<footer className="border-t border-[#253041] bg-[#0E131B] py-12 text-[#94A3B8]">
				<div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
					<div>
						<img src="/images/str8-logo-white.png" alt="str8" className="h-7 w-auto" />
						<p className="mt-3 max-w-md text-[13px] leading-relaxed">
							Autonomous AI-driven Security Threat Response (SOAR). Open-source GPL-2.0, built on
							a Native Rust Core.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
						<a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-white">
							str8sec/str8
						</a>
						<a href={LINKS.githubFlow} target="_blank" rel="noreferrer" className="hover:text-white">
							str8sec/str8-flow
						</a>
						<a href={LINKS.deploymentDocs} target="_blank" rel="noreferrer" className="hover:text-white">
							Deployment
						</a>
						<a href={LINKS.architectureDocs} target="_blank" rel="noreferrer" className="hover:text-white">
							Architecture
						</a>
						<a href={LINKS.threatModelDocs} target="_blank" rel="noreferrer" className="hover:text-white">
							Threat Model
						</a>
						<a href={LINKS.license} target="_blank" rel="noreferrer" className="hover:text-white">
							GPL-2.0
						</a>
						<button
							type="button"
							onClick={() => openLogin("cloud")}
							className="font-medium text-white hover:underline"
						>
							Log in
						</button>
					</div>
				</div>
			</footer>

			<LoginModal
				open={modalOpen}
				initialTab={modalTab}
				onClose={() => setModalOpen(false)}
				onJumpToSelfHost={jumpToSelfHost}
			/>
		</div>
	);
}
