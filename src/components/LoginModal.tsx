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
			className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F141D]/70 p-4"
			role="dialog"
			aria-modal="true"
			aria-labelledby="str8-login-title"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<div data-ui="login-dialog" className="w-full max-w-[500px]">
				<div className="ld-header flex items-center justify-between px-6 py-4">
					<div>
						<h2 id="str8-login-title" className="text-[19px] font-bold text-[#0F141D]">
							Log in to str8
						</h2>
						<p className="text-[13.5px] text-[#4B5565]">
							Choose str8 Cloud or open your self-hosted instance.
						</p>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="cursor-pointer rounded-[4px] p-1.5 text-[#4B5565] transition-colors hover:bg-[#F2F5F9] hover:text-[#0F141D]"
						aria-label="Close modal"
					>
						<OuiIcon type="cross" size={15} />
					</button>
				</div>

				<div className="ld-tabs grid grid-cols-2 p-1.5 gap-1">
					<button
						type="button"
						onClick={() => setTab("cloud")}
						className={`cursor-pointer flex items-center justify-center gap-2 rounded-[4px] py-2 text-[14px] font-medium transition-colors ${
							tab === "cloud" ? "ld-tab-active" : "text-[#4B5565] hover:text-[#0F141D]"
						}`}
					>
						<OuiIcon type="globe" size={14} />
						<span>str8 Cloud</span>
					</button>
					<button
						type="button"
						onClick={() => setTab("selfhost")}
						className={`cursor-pointer flex items-center justify-center gap-2 rounded-[4px] py-2 text-[14px] font-medium transition-colors ${
							tab === "selfhost" ? "ld-tab-active" : "text-[#4B5565] hover:text-[#0F141D]"
						}`}
					>
						<OuiIcon type="storage" size={14} />
						<span>Self-Hosted</span>
					</button>
				</div>

				<div className="p-6">
					{tab === "cloud" ? (
						<div className="space-y-6">
							<form onSubmit={handleOpenWorkspace} className="space-y-3">
								<label className="block text-[14px] font-medium text-[#0F141D]" htmlFor="workspace-input">
									Open an existing workspace
								</label>
								<div className="ld-input-wrap flex overflow-hidden">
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
										className="min-w-0 flex-1 px-3 py-2.5 text-[14px] text-[#0F141D] outline-none placeholder:text-[#7A8699]"
									/>
									<span className="ld-suffix flex items-center px-3 text-[13px] font-medium text-[#4B5565]">
										.{CLOUD_DOMAIN}
									</span>
								</div>
								{workspaceError && <p className="text-[13px] text-[#BD271E]">{workspaceError}</p>}
								<button
									type="submit"
									className="btn-primary w-full cursor-pointer"
								>
									<span>Continue to workspace</span>
									<OuiIcon type="arrowRight" size={14} />
								</button>
							</form>

							<div className="ld-divider pt-5">
								<div className="mb-2 flex items-center justify-between gap-2">
									<h3 className="text-[14px] font-semibold text-[#0F141D]">
										Create or manage a Cloud workspace
									</h3>
									<span className="rounded-[3px] bg-[#DFF4F2] px-2 py-0.5 text-[13px] font-medium text-[#01635B]">
										Beta live
									</span>
								</div>
								<p className="mb-4 text-[13.5px] leading-relaxed text-[#4B5565]">
									Sign in with Google or email on <code>cloud.{CLOUD_DOMAIN}</code> to launch an
									isolated workspace.
								</p>
								<a
									href={`https://cloud.${CLOUD_DOMAIN}`}
									className="btn-accent w-full"
								>
									<span>Open str8 Cloud portal</span>
									<OuiIcon type="arrowRight" size={14} />
								</a>
							</div>
						</div>
					) : (
						<div className="space-y-5">
							<form onSubmit={handleOpenSelfHost} className="space-y-3">
								<label className="block text-[14px] font-medium text-[#0F141D]" htmlFor="selfhost-input">
									Your self-hosted str8 URL
								</label>
								<div className="ld-input-wrap flex overflow-hidden">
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
										className="w-full px-3 py-2.5 text-[14px] text-[#0F141D] outline-none placeholder:text-[#7A8699]"
									/>
								</div>
								{selfHostError && <p className="text-[13px] text-[#BD271E]">{selfHostError}</p>}
								<button
									type="submit"
									className="btn-primary w-full cursor-pointer"
								>
									<span>Open instance</span>
									<OuiIcon type="popout" size={14} />
								</button>
							</form>

							<div className="rounded-[4px] bg-[#F2F5F9] p-4 text-[14px] text-[#4B5565]">
								<p className="font-semibold text-[#0F141D]">Do not have an instance yet?</p>
								<p className="mt-1 text-[13.5px] leading-relaxed">
									Deploy the Native Rust Core stack on your own server with a single command.
								</p>
								<button
									type="button"
									onClick={() => {
										onClose();
										onJumpToSelfHost();
									}}
									className="cursor-pointer mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#005EA6] hover:underline"
								>
									<span>Jump to Self-Host installer</span>
									<OuiIcon type="arrowRight" size={13} />
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
