import { useEffect, useRef, useState } from "react";
import { LINKS } from "../data/content.ts";
import { BrandMark } from "./BrandMark.tsx";

const FOOTER_GROUPS = [
	{
		title: "On this page",
		links: [
			{ label: "Console", href: "#console" },
			{ label: "Control", href: "#control" },
			{ label: "Test it", href: "#lab" },
			{ label: "Results", href: "#measured" },
			{ label: "Questions", href: "#questions" },
			{ label: "Install", href: "#deploy" },
		],
	},
	{
		title: "Docs",
		links: [
			{ label: "Deployment", href: LINKS.deploymentDocs },
			{ label: "Architecture", href: LINKS.architectureDocs },
			{ label: "Threat model", href: LINKS.threatModelDocs },
			{ label: "Raw timings", href: LINKS.rawRuns },
		],
	},
	{
		title: "Source",
		links: [
			{ label: "GitHub", href: LINKS.github },
			{ label: "Playbook engine", href: LINKS.githubFlow },
			{ label: "Releases", href: LINKS.releases },
			{ label: "Contribute", href: LINKS.contributing },
			{ label: "Report a bug", href: LINKS.issues },
		],
	},
	{ title: "str8 Cloud", links: [{ label: "Open the beta", href: LINKS.cloudPortal }] },
] as const;

function Footer({ onOpenLogin }: { onOpenLogin: () => void }) {
	return (
		<footer className="wrap footer">
			<div className="footer-card">
				<div className="footer-main">
					<div className="footer-brand">
						<a href="#main" aria-label="str8, back to top">
							<img src="/images/str8-logo-dark.png" alt="" width={1174} height={380} />
						</a>
						<p>Open-source security response for Linux, Windows and macOS.</p>
					</div>
					<nav aria-label="Footer">
						{FOOTER_GROUPS.map((group) => (
							<div key={group.title}>
								<h2>{group.title}</h2>
								<ul>
									{group.links.map((link) => (
										<li key={link.label}>
											<a href={link.href}>{link.label}</a>
										</li>
									))}
									{group.title === "str8 Cloud" && (
										<li>
											<button type="button" onClick={onOpenLogin}>
												Log in
											</button>
										</li>
									)}
								</ul>
							</div>
						))}
					</nav>
				</div>
				<div className="footer-legal">
					<p>
						Free under <a href={LINKS.license}>GPL-2.0</a>. This page loads nothing from third
						parties.
					</p>
					<p>
						<a href="/privacy">Privacy</a>
						<a href="/terms">Terms</a>
					</p>
				</div>
			</div>
		</footer>
	);
}

export function SiteFooter({ onOpenLogin }: { onOpenLogin: () => void }) {
	const close = useRef<HTMLElement>(null);
	const [seen, setSeen] = useState(false);

	useEffect(() => {
		const el = close.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				setSeen(true);
				observer.disconnect();
			},
			{ threshold: 0.35 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div className="page-end">
			<section
				ref={close}
				className="close"
				data-seen={seen ? "" : undefined}
				aria-labelledby="close-title"
			>
				<div className="wrap close-inner">
					<div>
						<h2 id="close-title">Try it on one machine tonight.</h2>
						<div className="close-actions">
							<a href="#deploy" className="btn btn-white">
								Install str8
							</a>
							<a href={LINKS.github} className="btn btn-outline">
								Read the source
							</a>
						</div>
					</div>
				</div>
				<BrandMark className="close-mark" />
			</section>
			<Footer onOpenLogin={onOpenLogin} />
		</div>
	);
}
