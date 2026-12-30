import { useEffect, useRef, useState } from "react";
import { LINKS } from "../data/content.ts";
import { BrandMark } from "./BrandMark.tsx";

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
		<>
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
			<footer className="footer">
				<div className="wrap footer-inner">
					<p>str8, Security Threat Response. Open source under GPL-2.0.</p>
					<nav aria-label="Footer">
						<a href={LINKS.github}>GitHub</a>
						<a href={LINKS.releases}>Releases</a>
						<a href={LINKS.deploymentDocs}>Docs</a>
						<a href={LINKS.cloudPortal}>Cloud</a>
						<button type="button" onClick={onOpenLogin}>
							Log in
						</button>
						<a href="/privacy">Privacy</a>
						<a href="/terms">Terms</a>
					</nav>
				</div>
			</footer>
		</>
	);
}
