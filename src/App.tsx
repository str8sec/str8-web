import { useCallback, useState } from "react";
import { AuditLab } from "./components/AuditLab.tsx";
import { ConsoleTour } from "./components/ConsoleTour.tsx";
import { ControlSteps } from "./components/ControlSteps.tsx";
import { Deploy } from "./components/Deploy.tsx";
import { HashDrop } from "./components/HashDrop.tsx";
import { HeroPlaybook } from "./components/HeroPlaybook.tsx";
import { LegalPage } from "./components/LegalPage.tsx";
import { LoginModal } from "./components/LoginModal.tsx";
import { Measured } from "./components/Measured.tsx";
import { NotFound } from "./components/NotFound.tsx";
import { Questions } from "./components/Questions.tsx";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { WorksWith } from "./components/WorksWith.tsx";
import { LINKS } from "./data/content.ts";

function jumpToInstall() {
	document.getElementById("deploy")?.scrollIntoView();
}

function LandingPage() {
	const [loginOpen, setLoginOpen] = useState(false);
	const openLogin = useCallback(() => setLoginOpen(true), []);
	const closeLogin = useCallback(() => setLoginOpen(false), []);

	return (
		<>
			<a href="#main" className="skip-link">
				Skip to content
			</a>
			<SiteHeader onOpenLogin={openLogin} />
			<main id="main">
				<section className="hero" aria-labelledby="hero-title">
					<div className="wrap">
						<h1 id="hero-title">
							Malware lands.
							<br /> Three seconds later, it’s <span className="locked-word">locked.</span>
						</h1>
						<p className="hero-lead">
							str8 is open-source security response for Linux, Windows and macOS. A small Rust agent
							spots the file, threat feeds judge it, and a playbook locks it or asks you first.
						</p>
						<div className="hero-actions">
							<a href="#deploy" className="btn btn-primary">
								Install str8
							</a>
							<a href={LINKS.cloudPortal} className="btn btn-plain">
								Try the Cloud beta
							</a>
						</div>
						<HeroPlaybook />
						<p className="hero-note">
							Simulated run of the real malware playbook. The first file plays at the measured
							average.
						</p>
					</div>
				</section>
				<ConsoleTour />
				<WorksWith />
				<ControlSteps />
				<section id="lab" className="wrap lab" aria-labelledby="lab-title">
					<h2 id="lab-title" className="title">
						Two claims you can test right here
					</h2>
					<div className="lab-grid">
						<HashDrop />
						<AuditLab />
					</div>
				</section>
				<Measured />
				<Questions />
				<Deploy onOpenLogin={openLogin} />
			</main>
			<SiteFooter onOpenLogin={openLogin} />
			<LoginModal
				open={loginOpen}
				initialTab="cloud"
				onClose={closeLogin}
				onJumpToSelfHost={jumpToInstall}
			/>
		</>
	);
}

export function App({ path }: { path: string }) {
	const pathname = path.replace(/\/+$/, "") || "/";
	if (pathname === "/") return <LandingPage />;
	if (pathname === "/privacy") return <LegalPage kind="privacy" />;
	if (pathname === "/terms") return <LegalPage kind="terms" />;
	return <NotFound />;
}
