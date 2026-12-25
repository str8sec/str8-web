import { useState } from "react";
import { INSTALL_TABS, LINKS } from "../data/content.ts";
import { OuiIcon } from "./OuiIcon.tsx";

interface DeploySectionProps {
	onOpenCloudLogin: () => void;
}

const SELF_HOST_FEATURES = [
	"Multi-arch GHCR images (linux/amd64 and linux/arm64)",
	"Bundled Linux, Windows, and macOS endpoint binaries",
	"First-run web admin setup with optional Caddy HTTPS",
	"Built-in MCP Server (soar_mcp_server.py) and scoped API keys",
	"Optional Wazuh 4.14 and n8n 2.48 legacy compatibility",
];

const CLOUD_FEATURES = [
	"Dedicated isolated container stack per workspace (no shared DB)",
	"Single-domain console and agent enrollment (<team>.str8sec.id)",
	"Automatic TLS, managed runtime upgrades, and health checks",
	"Managed read-only MISP OSINT threat intelligence feed",
	"Same open-source core and capabilities as self-hosted str8",
];

export function DeploySection({ onOpenCloudLogin }: DeploySectionProps) {
	const [activeTabId, setActiveTabId] = useState(INSTALL_TABS[0].id);
	const [copied, setCopied] = useState(false);

	const activeTab = INSTALL_TABS.find((t) => t.id === activeTabId) ?? INSTALL_TABS[0];

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(activeTab.command);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	}

	return (
		<section id="deploy" className="border-t border-[#D3DAE6] bg-[#FAFBFD] py-20 lg:py-24">
			<div className="mx-auto max-w-6xl px-5 sm:px-8">
				<div className="max-w-2xl">
					<p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#006BB4]">
						Deployment Models
					</p>
					<h2 className="mt-2.5 text-[32px] font-bold leading-[1.12] text-[#1A1C21] sm:text-[40px]">
						Run str8 where your data belongs.
					</h2>
					<p className="mt-3 text-[16px] leading-relaxed text-[#535966]">
						Keep complete infrastructure control with our one-command GPL-2.0 self-host stack, or
						request a dedicated isolated workspace on str8 Cloud.
					</p>
				</div>

				<div className="mt-12 grid gap-6 lg:grid-cols-12">
					<article
						id="self-host"
						className="flex flex-col rounded-xl border border-[#D3DAE6] bg-white p-6 sm:p-8 lg:col-span-7"
					>
						<div className="flex flex-wrap items-start justify-between gap-3">
							<div className="flex items-center gap-3">
								<span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E131B] text-white">
									<OuiIcon type="storage" size={18} />
								</span>
								<div>
									<h3 className="text-[22px] font-semibold text-[#1A1C21]">Self-Host</h3>
									<p className="text-[13px] text-[#535966]">Open-Source GPL-2.0, free forever</p>
								</div>
							</div>
							<span className="rounded-sm bg-[#017D73]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#017D73]">
								AVAILABLE NOW
							</span>
						</div>

						<div className="mt-6 overflow-hidden rounded-lg border border-[#253041] bg-[#0E131B]">
							<div className="flex items-center justify-between border-b border-[#253041] px-3 py-2">
								<div className="flex flex-wrap items-center gap-1">
									{INSTALL_TABS.map((tab) => {
										const active = tab.id === activeTab.id;
										return (
											<button
												key={tab.id}
												type="button"
												onClick={() => {
													setActiveTabId(tab.id);
													setCopied(false);
												}}
												className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
													active
														? "bg-[#2A7EFB] text-white"
														: "text-[#94A3B8] hover:bg-[#1E2736] hover:text-white"
												}`}
											>
												{tab.label}
											</button>
										);
									})}
								</div>
								<button
									type="button"
									onClick={handleCopy}
									className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#334155] bg-[#151C27] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition hover:border-[#2A7EFB] hover:text-white"
								>
									{copied ? (
										<OuiIcon type="check" size={13} className="text-[#34D399]" />
									) : (
										<OuiIcon type="copy" size={13} />
									)}
									{copied ? "Copied" : "Copy"}
								</button>
							</div>
							<div className="p-4">
								<div className="flex items-start gap-2.5 font-mono text-[12px] leading-relaxed text-[#E2E8F0] sm:text-[13px]">
									<OuiIcon type="console" size={15} className="mt-0.5 text-[#60A5FA]" />
									<code className="break-all">{activeTab.command}</code>
								</div>
								<p className="mt-3 border-t border-[#253041] pt-2.5 text-[12px] text-[#94A3B8]">
									{activeTab.hint}
								</p>
							</div>
						</div>

						<ul className="mt-6 space-y-2.5">
							{SELF_HOST_FEATURES.map((item) => (
								<li key={item} className="flex items-start gap-2.5 text-[14px] text-[#343741]">
									<OuiIcon type="check" size={14} className="mt-1 text-[#017D73]" />
									<span>{item}</span>
								</li>
							))}
						</ul>

						<div className="mt-8 flex flex-wrap gap-3 pt-2">
							<a
								href={LINKS.github}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 rounded-lg bg-[#0E131B] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#1E2736]"
							>
								<OuiIcon type="github" size={15} />
								View on GitHub
							</a>
							<a
								href={LINKS.deploymentDocs}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1.5 rounded-lg border border-[#D3DAE6] bg-white px-4 py-2.5 text-[13px] font-medium text-[#1A1C21] transition hover:bg-[#F5F7FA]"
							>
								Deployment Guide
								<OuiIcon type="popout" size={14} className="text-[#535966]" />
							</a>
						</div>
					</article>

					<article
						id="cloud"
						className="flex flex-col rounded-xl border border-[#253041] bg-[#0E131B] p-6 text-white sm:p-8 lg:col-span-5"
					>
						<div className="flex flex-wrap items-start justify-between gap-3">
							<div className="flex items-center gap-3">
								<span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2A7EFB] text-white">
									<OuiIcon type="globe" size={18} />
								</span>
								<div>
									<h3 className="text-[22px] font-semibold text-white">str8 Cloud</h3>
									<p className="text-[13px] text-[#94A3B8]">Managed isolated workspaces</p>
								</div>
							</div>
							<span className="rounded-sm bg-[#017D73]/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#34D399]">
								BETA LIVE
							</span>
						</div>

						<p className="mt-6 text-[14px] leading-relaxed text-[#CBD5E1]">
							Each organization receives its own isolated container stack with dedicated SQLite
							storage, <code className="font-mono text-[13px] text-white">soar-indexer-rs</code>, and{" "}
							<code className="font-mono text-[13px] text-white">str8-flow</code> under a single
							hostname such as{" "}
							<code className="font-mono text-[13px] text-[#60A5FA]">acme.str8sec.id</code>.
						</p>

						<ul className="mt-6 space-y-2.5">
							{CLOUD_FEATURES.map((item) => (
								<li key={item} className="flex items-start gap-2.5 text-[14px] text-[#E2E8F0]">
									<OuiIcon type="check" size={14} className="mt-1 text-[#60A5FA]" />
									<span>{item}</span>
								</li>
							))}
						</ul>

						<div className="mt-auto pt-8">
							<div className="flex flex-col gap-2.5">
								<a
									href="https://cloud.str8sec.id"
									className="block w-full rounded-lg bg-[#2A7EFB] px-4 py-2.5 text-center text-[13px] font-medium text-white transition hover:bg-[#1D6FE5]"
								>
									Create Free Workspace
								</a>
								<button
									type="button"
									onClick={onOpenCloudLogin}
									className="w-full rounded-lg border border-[#334155] bg-[#151C27] px-4 py-2.5 text-[13px] font-medium text-[#E2E8F0] transition hover:border-[#64748B] hover:text-white"
								>
									Open Existing Workspace
								</button>
							</div>
							<p className="mt-3 text-[12px] leading-relaxed text-[#94A3B8]">
								Email verification and isolated per-tenant container provisioning are live on{" "}
								<code className="font-mono text-[#E2E8F0]">cloud.str8sec.id</code> (limited beta
								capacity).
							</p>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
