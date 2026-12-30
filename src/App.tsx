import { useEffect, useState } from "react";
import { CommandConsoleSection } from "./components/CommandConsoleSection.tsx";
import { DeployIndexSection } from "./components/DeployIndexSection.tsx";
import { HeroContainmentFragment } from "./components/HeroContainmentFragment.tsx";
import { LegalPage } from "./components/LegalPage.tsx";
import { LoginModal, type LoginModalTab } from "./components/LoginModal.tsx";
import { OuiIcon } from "./components/OuiIcon.tsx";
import { PipelineStrip } from "./components/PipelineStrip.tsx";
import { PolicyShowcase } from "./components/PolicyShowcase.tsx";
import { LINKS, PROOF_PLATFORMS } from "./data/content.ts";

const NAV_LINKS = [
	{ label: "Response", href: "#response" },
	{ label: "Pipeline", href: "#pipeline" },
	{ label: "Console", href: "#console" },
	{ label: "Deploy", href: "#deploy" },
] as const;

export function App() {
	const pathname =
		typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/";
	const [loginOpen, setLoginOpen] = useState(false);
	const [loginTab, setLoginTab] = useState<LoginModalTab>("cloud");
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	useEffect(() => {
		if (pathname === "/privacy" || pathname === "/terms") return;
		const targets = document.querySelectorAll<HTMLElement>(".reveal-block");
		if (!targets.length) return;

		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (prefersReduced || typeof IntersectionObserver === "undefined") {
			for (const el of targets) el.classList.add("is-visible");
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
		);

		for (const el of targets) observer.observe(el);
		return () => observer.disconnect();
	}, [pathname]);

	if (pathname === "/privacy") {
		return <LegalPage kind="privacy" />;
	}
	if (pathname === "/terms") {
		return <LegalPage kind="terms" />;
	}

	function openLogin(tab: LoginModalTab) {
		setLoginTab(tab);
		setLoginOpen(true);
		setMobileMenuOpen(false);
	}

	function jumpToSelfHost() {
		document.getElementById("deploy")?.scrollIntoView({ behavior: "smooth" });
	}

	return (
		<div className="min-h-[100svh] bg-white text-[#0F141D]">
			{/* Plain top bar */}
			<header className="bg-white">
				<div className="page-gutter mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6">
					<a href="/" className="flex items-center shrink-0" aria-label="str8 home">
						<img src="/images/str8-logo-dark.png" alt="str8" className="h-7 w-auto" />
					</a>

					<nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#263040]" aria-label="Primary">
						{NAV_LINKS.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="hover:text-[#005EA6] transition-colors"
							>
								{link.label}
							</a>
						))}
					</nav>

					<div className="hidden md:flex items-center gap-4">
						<button
							type="button"
							onClick={() => openLogin("cloud")}
							className="cursor-pointer px-2 py-2 text-[15px] font-medium text-[#0F141D] hover:text-[#005EA6] transition-colors"
						>
							Log in
						</button>
						<a href={LINKS.cloudPortal} className="btn-accent">
							Start Cloud
						</a>
					</div>

					<button
						type="button"
						className="md:hidden cursor-pointer p-2 text-[#0F141D]"
						aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
						aria-expanded={mobileMenuOpen}
						onClick={() => setMobileMenuOpen((prev) => !prev)}
					>
						<OuiIcon type={mobileMenuOpen ? "cross" : "menu"} size={20} />
					</button>
				</div>

				{mobileMenuOpen && (
					<div className="md:hidden bg-[#F2F5F9] page-gutter py-5 space-y-4">
						<nav className="flex flex-col gap-3 text-[16px] font-medium text-[#0F141D]" aria-label="Mobile">
							{NAV_LINKS.map((link) => (
								<a
									key={link.href}
									href={link.href}
									onClick={() => setMobileMenuOpen(false)}
									className="py-1 hover:text-[#005EA6]"
								>
									{link.label}
								</a>
							))}
						</nav>
						<div className="flex flex-wrap items-center gap-3 pt-2">
							<a href={LINKS.cloudPortal} className="btn-accent">
								Start Cloud
							</a>
							<button
								type="button"
								onClick={() => openLogin("cloud")}
								className="btn-quiet cursor-pointer"
							>
								Log in
							</button>
						</div>
					</div>
				)}
			</header>

			<main>
				{/* Hero: Fragment on a shaped stage */}
				<section className="relative bg-white overflow-x-clip" aria-labelledby="hero-heading">
					<div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(92svh-76px)] items-stretch">
						<div className="lg:col-span-5 page-gutter pt-12 sm:pt-16 lg:pt-24 pb-12 lg:pb-20 flex flex-col justify-start">
							<h1 id="hero-heading" className="display-h1 text-[#0F141D]">
								<span className="line-mask">
									<span className="line-rise" style={{ ["--line-idx" as string]: 0 }}>
										Threat response
									</span>
								</span>
								<span className="line-mask">
									<span className="line-rise" style={{ ["--line-idx" as string]: 1 }}>
										in 45 megabytes.
									</span>
								</span>
							</h1>

							<p
								className="hero-load mt-7 max-w-[38ch] text-[17px] sm:text-[18.5px] leading-[1.52] text-[#263040]"
								style={{ ["--load-delay" as string]: "300ms" }}
							>
								Open-source Rust SOAR with 6-feed threat intel, AI triage, and reversible endpoint
								quarantine. Self-host under GPL-2.0 or launch an isolated str8 Cloud tenant.
							</p>

							<div
								className="hero-load mt-8 flex flex-wrap items-center gap-4"
								style={{ ["--load-delay" as string]: "410ms" }}
							>
								<a href={LINKS.cloudPortal} className="btn-primary">
									<span>Launch str8 Cloud</span>
									<OuiIcon type="arrowRight" size={14} />
								</a>
								<a
									href="#deploy"
									className="px-2 py-2 text-[15px] font-medium text-[#0F141D] underline underline-offset-4 decoration-[#005EA6] hover:text-[#005EA6] transition-colors"
								>
									Self-host free
								</a>
							</div>

							<div
								className="hero-load mt-12 flex flex-wrap gap-x-8 gap-y-4 text-[14px] text-[#4B5565] tabular-nums"
								style={{ ["--load-delay" as string]: "500ms" }}
							>
								<div>
									<div className="text-[20px] font-bold text-[#0F141D]">5.49 MiB</div>
									<div>str8-flow idle RAM</div>
								</div>
								<div>
									<div className="text-[20px] font-bold text-[#0F141D]">39.57 MiB</div>
									<div>soar-indexer-rs RAM</div>
								</div>
								<div>
									<div className="text-[20px] font-bold text-[#0F141D]">14 to 20 ms</div>
									<div>agent ACK latency</div>
								</div>
							</div>
						</div>

						<div className="lg:col-span-7 flex flex-col justify-end lg:pt-20">
							<div className="hero-stage shutter-frame w-full pt-12 sm:pt-14 pl-5 sm:pl-14 pr-5 sm:pr-0 pb-10 sm:pb-0 lg:min-h-[540px] flex items-end overflow-clip">
								<div className="w-full sm:translate-y-6">
									<HeroContainmentFragment />
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Proof: One quiet logo row */}
				<section className="bg-white py-20 sm:py-28" aria-label="Supported platforms and core runtime">
					<div className="page-gutter mx-auto max-w-[1440px] reveal-block">
						<div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
							<p className="text-[17px] font-medium text-[#4B5565] shrink-0">
								Native Rust across
							</p>
							<div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-1 lg:items-center lg:justify-between gap-x-8 gap-y-7 text-[#0F141D]">
								{PROOF_PLATFORMS.map((item) => (
									<div key={item.label} className="flex items-center gap-2.5">
										<OuiIcon type={item.icon} size={22} className="text-[#0F141D] shrink-0" />
										<span className="text-[17px] sm:text-[18px] font-medium tracking-[-0.01em] whitespace-nowrap">
											{item.label}
										</span>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* Showcase: One control, blown up */}
				<PolicyShowcase />

				{/* How it works: One card, four fields */}
				<PipelineStrip />

				{/* Features: Giant command list + real screenshots */}
				<CommandConsoleSection />

				{/* Pricing / Deploy: Plan names, one live figure */}
				<DeployIndexSection onOpenLogin={openLogin} />
			</main>

			{/* Footer: A single quiet line */}
			<footer className="bg-white pt-24 sm:pt-36 pb-8">
				<div className="page-gutter mx-auto max-w-[1440px]">
					<div className="quiet-footer text-[14px] sm:text-[15px]">
						<p className="text-[#4B5565]">str8: Autonomous Rust SOAR</p>

						<div className="flex flex-wrap items-center gap-6 text-[#0F141D] font-medium">
							<a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-[#005EA6] transition-colors">
								GitHub
							</a>
							<a href={LINKS.architectureDocs} target="_blank" rel="noreferrer" className="hover:text-[#005EA6] transition-colors">
								Docs
							</a>
							<a href={LINKS.cloudPortal} className="hover:text-[#005EA6] transition-colors">
								str8 Cloud
							</a>
							<button
								type="button"
								onClick={() => openLogin("cloud")}
								className="cursor-pointer hover:text-[#005EA6] transition-colors"
							>
								Log in
							</button>
						</div>

						<div className="flex flex-wrap items-center md:justify-end gap-5 text-[#4B5565]">
							<span className="tabular-nums">2026</span>
							<a href="/privacy" className="hover:text-[#0F141D] transition-colors">
								Privacy
							</a>
							<a href="/terms" className="hover:text-[#0F141D] transition-colors">
								Terms
							</a>
						</div>
					</div>
				</div>
			</footer>

			<LoginModal
				open={loginOpen}
				initialTab={loginTab}
				onClose={() => setLoginOpen(false)}
				onJumpToSelfHost={jumpToSelfHost}
			/>
		</div>
	);
}

export default App;
