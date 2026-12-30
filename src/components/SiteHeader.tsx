import { useEffect, useRef, useState } from "react";
import { LINKS } from "../data/content.ts";
import { OuiIcon } from "./OuiIcon.tsx";

const NAV = [
	{ label: "Console", href: "#console" },
	{ label: "Control", href: "#control" },
	{ label: "Results", href: "#measured" },
	{ label: "Docs", href: LINKS.deploymentDocs },
] as const;

export function SiteHeader({ onOpenLogin }: { onOpenLogin: () => void }) {
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setOpen(false);
			toggle.current?.focus();
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<header className="site-header">
			<div className="site-bar">
				<a href="/" className="site-logo" aria-label="str8 home">
					<img src="/images/str8-logo-dark.png" alt="str8" width={1174} height={380} />
				</a>
				<button
					ref={toggle}
					type="button"
					className="site-menu"
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="site-nav"
					onClick={() => setOpen(!open)}
				>
					<OuiIcon type={open ? "cross" : "menu"} size={18} />
				</button>
				<nav className="site-nav" id="site-nav" data-open={open ? "" : undefined} aria-label="Main">
					{NAV.map((link) => (
						<a key={link.href} href={link.href} onClick={() => setOpen(false)}>
							{link.label}
						</a>
					))}
				</nav>
				<div className="site-actions">
					<a href={LINKS.github} className="site-github" aria-label="str8 on GitHub">
						<OuiIcon type="github" size={20} />
					</a>
					<button type="button" className="site-login" onClick={onOpenLogin}>
						Log in
					</button>
					<a href="#deploy" className="btn btn-primary btn-small">
						Install str8
					</a>
				</div>
			</div>
		</header>
	);
}
