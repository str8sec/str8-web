import { type FormEvent, useEffect, useRef, useState } from "react";
import { CLOUD_DOMAIN, validateEmail, validateSelfHostUrl, validateWorkspaceSlug } from "../lib/routing.ts";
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

	const [reqEmail, setReqEmail] = useState("");
	const [reqSlug, setReqSlug] = useState("");
	const [reqLoading, setReqLoading] = useState(false);
	const [reqError, setReqError] = useState<string | null>(null);
	const [reqSuccess, setReqSuccess] = useState<string | null>(null);

	const [selfHostInput, setSelfHostInput] = useState("");
	const [selfHostError, setSelfHostError] = useState<string | null>(null);

	const firstInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (!open) return;
		setTab(initialTab);
		setWorkspaceError(null);
		setReqError(null);
		setReqSuccess(null);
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

	async function handleEarlyAccess(event: FormEvent) {
		event.preventDefault();
		setReqError(null);
		setReqSuccess(null);

		if (!validateEmail(reqEmail)) {
			setReqError("Please enter a valid work email address.");
			return;
		}
		if (reqSlug.trim()) {
			const slugCheck = validateWorkspaceSlug(reqSlug, { allowReserved: false });
			if (!slugCheck.ok) {
				setReqError(slugCheck.error);
				return;
			}
		}

		setReqLoading(true);
		try {
			const response = await fetch("/api/cloud-interest", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: reqEmail.trim(),
					workspaceSlug: reqSlug.trim(),
				}),
			});
			const data = (await response.json()) as { ok?: boolean; error?: string; message?: string };
			if (!response.ok || !data.ok) {
				setReqError(data.error ?? "Unable to submit request right now.");
				return;
			}
			setReqSuccess(data.message ?? "Early access request received.");
			setReqEmail("");
			setReqSlug("");
		} catch {
			setReqError("Network error while submitting request. Please try again.");
		} finally {
			setReqLoading(false);
		}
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
								<div className="mb-3 flex items-center justify-between gap-2">
									<h3 className="text-[13px] font-semibold text-[#1A1C21]">
										New to str8 Cloud? Request Early Access
									</h3>
									<span className="rounded-sm bg-[#2A7EFB]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#006BB4]">
										Phase 2
									</span>
								</div>
								<p className="mb-3 text-[12px] leading-relaxed text-[#535966]">
									Automated isolated container provisioning ({`<team>.${CLOUD_DOMAIN}`}) is rolling out.
									Reserve your workspace name below.
								</p>

								{reqSuccess ? (
									<div className="flex items-start gap-2.5 rounded-lg border border-[#017D73]/25 bg-[#017D73]/8 p-3 text-[13px] text-[#015D56]">
										<OuiIcon type="checkInCircleFilled" size={15} className="mt-0.5 text-[#017D73]" />
										<span>{reqSuccess}</span>
									</div>
								) : (
									<form onSubmit={handleEarlyAccess} className="space-y-2.5">
										<input
											type="email"
											value={reqEmail}
											onChange={(e) => setReqEmail(e.target.value)}
											placeholder="you@company.com"
											required
											className="w-full rounded-lg border border-[#D3DAE6] px-3 py-2 text-[13px] text-[#1A1C21] outline-none placeholder:text-[#8A94A6] focus:border-[#2A7EFB] focus:ring-2 focus:ring-[#2A7EFB]/20"
										/>
										<div className="flex overflow-hidden rounded-lg border border-[#D3DAE6] focus-within:border-[#2A7EFB] focus-within:ring-2 focus-within:ring-[#2A7EFB]/20">
											<input
												type="text"
												value={reqSlug}
												onChange={(e) => setReqSlug(e.target.value)}
												placeholder="desired-workspace (optional)"
												className="min-w-0 flex-1 px-3 py-2 font-mono text-[12px] text-[#1A1C21] outline-none placeholder:text-[#8A94A6]"
											/>
											<span className="flex items-center border-l border-[#D3DAE6] bg-[#F5F7FA] px-2.5 font-mono text-[12px] text-[#535966]">
												.{CLOUD_DOMAIN}
											</span>
										</div>
										{reqError && <p className="text-[12px] text-[#BD271E]">{reqError}</p>}
										<button
											type="submit"
											disabled={reqLoading}
											className="w-full rounded-lg bg-[#2A7EFB] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#006BB4] disabled:cursor-not-allowed disabled:opacity-60"
										>
											{reqLoading ? "Submitting..." : "Request Cloud Workspace"}
										</button>
									</form>
								)}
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
