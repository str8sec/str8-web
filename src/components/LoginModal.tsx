import { type FormEvent, useEffect, useRef, useState } from "react";
import { CLOUD_DOMAIN, validateSelfHostUrl, validateWorkspaceSlug } from "../lib/routing.ts";
import { OuiIcon } from "./OuiIcon.tsx";

export type LoginModalTab = "cloud" | "selfhost";

interface LoginModalProps {
	open: boolean;
	initialTab: LoginModalTab;
	onClose: () => void;
	onJumpToSelfHost: () => void;
}

export function LoginModal({ open, initialTab, onClose, onJumpToSelfHost }: LoginModalProps) {
	const [tab, setTab] = useState<LoginModalTab>(initialTab);
	const [workspaceInput, setWorkspaceInput] = useState("");
	const [workspaceError, setWorkspaceError] = useState<string | null>(null);

	const [selfHostInput, setSelfHostInput] = useState("");
	const [selfHostError, setSelfHostError] = useState<string | null>(null);

	const firstInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (!open) return;
		setTab(initialTab);
		setWorkspaceError(null);
		setSelfHostError(null);
		const timer = window.setTimeout(() => firstInputRef.current?.focus(), 40);
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			window.clearTimeout(timer);
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [open, initialTab, onClose]);

	if (!open) return null;

	function handleOpenWorkspace(event: FormEvent) {
		event.preventDefault();
		const res = validateWorkspaceSlug(workspaceInput, { allowReserved: true });
		if (!res.ok) {
			setWorkspaceError(res.error);
			return;
		}
		setWorkspaceError(null);
		window.location.assign(res.url);
	}

	function handleOpenSelfHost(event: FormEvent) {
		event.preventDefault();
		const res = validateSelfHostUrl(selfHostInput);
		if (!res.ok) {
			setSelfHostError(res.error);
			return;
		}
		setSelfHostError(null);
		window.open(res.url, "_blank", "noopener,noreferrer");
	}

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E131B]/65 p-4 backdrop-blur-xs"
			role="dialog"
			aria-modal="true"
			aria-labelledby="str8-login-title"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<div className="w-full max-w-[500px] overflow-hidden rounded-xl border border-[#D3DAE6] bg-white shadow-2xl">
				<div className="flex items-center justify-between border-b border-[#D3DAE6] px-6 py-4">
					<div>
						<h2 id="str8-login-title" className="text-[18px] font-semibold text-[#1A1C21]">
							Log in to str8
						</h2>
						<p className="text-[13px] text-[#535966]">
							Choose str8 Cloud or open your self-hosted instance.
						</p>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="rounded-md p-1.5 text-[#535966] transition hover:bg-[#F5F7FA] hover:text-[#1A1C21]"
						aria-label="Close modal"
					>
						<OuiIcon type="cross" size={14} />
					</button>
				</div>

				<div className="grid grid-cols-2 border-b border-[#D3DAE6] bg-[#F5F7FA] p-1">
					<button
						type="button"
						onClick={() => setTab("cloud")}
						className={`flex items-center justify-center gap-2 rounded-lg py-2 text-[13px] font-medium transition ${
							tab === "cloud"
								? "bg-white text-[#1A1C21] shadow-xs ring-1 ring-[#D3DAE6]"
								: "text-[#535966] hover:text-[#1A1C21]"
						}`}
					>
						<OuiIcon type="globe" size={14} />
						str8 Cloud
					</button>
					<button
						type="button"
						onClick={() => setTab("selfhost")}
						className={`flex items-center justify-center gap-2 rounded-lg py-2 text-[13px] font-medium transition ${
							tab === "selfhost"
								? "bg-white text-[#1A1C21] shadow-xs ring-1 ring-[#D3DAE6]"
								: "text-[#535966] hover:text-[#1A1C21]"
						}`}
					>
						<OuiIcon type="storage" size={14} />
						Self-Hosted
					</button>
				</div>

				<div className="p-6">
					{tab === "cloud" ? (
						<div className="space-y-6">
							<form onSubmit={handleOpenWorkspace} className="space-y-3">
								<label className="block text-[13px] font-medium text-[#1A1C21]" htmlFor="workspace-input">
									Open an existing workspace
								</label>
								<div className="flex overflow-hidden rounded-lg border border-[#D3DAE6] bg-white focus-within:border-[#2A7EFB] focus-within:ring-2 focus-within:ring-[#2A7EFB]/20">
									<input
										ref={firstInputRef}
										id="workspace-input"
										type="text"
										value={workspaceInput}
										onChange={(e) => {
											setWorkspaceInput(e.target.value);
											if (workspaceError) setWorkspaceError(null);
										}}
										placeholder="your-team"
										autoComplete="off"
										className="min-w-0 flex-1 px-3 py-2.5 font-mono text-[13px] text-[#1A1C21] outline-none placeholder:text-[#8A94A6]"
									/>
									<span className="flex items-center border-l border-[#D3DAE6] bg-[#F5F7FA] px-3 font-mono text-[12px] text-[#535966]">
										.{CLOUD_DOMAIN}
									</span>
								</div>
								{workspaceError && <p className="text-[12px] text-[#BD271E]">{workspaceError}</p>}
								<button
									type="submit"
									className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E131B] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#1E2736]"
								>
									Continue to workspace
									<OuiIcon type="arrowRight" size={14} />
								</button>
							</form>

							<div className="border-t border-[#D3DAE6] pt-5">
								<div className="mb-2 flex items-center justify-between gap-2">
									<h3 className="text-[13px] font-semibold text-[#1A1C21]">
										Manage or create a str8 Cloud workspace
									</h3>
									<span className="rounded-sm bg-[#017D73]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#017D73]">
										Beta Live
									</span>
								</div>
								<p className="mb-4 text-[12px] leading-relaxed text-[#535966]">
									Sign in or create an account on <code className="font-mono text-[#1A1C21]">cloud.{CLOUD_DOMAIN}</code>{" "}
									to launch an isolated workspace with one-click console access.
								</p>
								<a
									href={`https://cloud.${CLOUD_DOMAIN}`}
									className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2A7EFB] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#006BB4]"
								>
									Sign in or Create Account on str8 Cloud
									<OuiIcon type="arrowRight" size={14} />
								</a>
							</div>
						</div>
					) : (
						<div className="space-y-5">
							<form onSubmit={handleOpenSelfHost} className="space-y-3">
								<label className="block text-[13px] font-medium text-[#1A1C21]" htmlFor="selfhost-input">
									Your self-hosted str8 URL
								</label>
								<input
									ref={firstInputRef}
									id="selfhost-input"
									type="text"
									value={selfHostInput}
									onChange={(e) => {
										setSelfHostInput(e.target.value);
										if (selfHostError) setSelfHostError(null);
									}}
									placeholder="https://str8.yourcompany.com"
									className="w-full rounded-lg border border-[#D3DAE6] px-3 py-2.5 font-mono text-[13px] text-[#1A1C21] outline-none placeholder:text-[#8A94A6] focus:border-[#2A7EFB] focus:ring-2 focus:ring-[#2A7EFB]/20"
								/>
								{selfHostError && <p className="text-[12px] text-[#BD271E]">{selfHostError}</p>}
								<button
									type="submit"
									className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E131B] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#1E2736]"
								>
									Open instance
									<OuiIcon type="popout" size={14} />
								</button>
							</form>

							<div className="rounded-lg border border-[#D3DAE6] bg-[#F5F7FA] p-4 text-[13px] text-[#535966]">
								<p className="font-medium text-[#1A1C21]">Do not have an instance yet?</p>
								<p className="mt-1 text-[12px] leading-relaxed">
									Deploy the full Native Rust Core stack on your own server in under a minute with a single
									command.
								</p>
								<button
									type="button"
									onClick={() => {
										onClose();
										onJumpToSelfHost();
									}}
									className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#006BB4] hover:underline"
								>
									Jump to Self-Host installer
									<OuiIcon type="arrowRight" size={12} />
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
