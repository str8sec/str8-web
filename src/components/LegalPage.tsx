import { OuiIcon } from "./OuiIcon.tsx";

interface LegalPageProps {
	kind: "privacy" | "terms";
}

export function LegalPage({ kind }: LegalPageProps) {
	const isPrivacy = kind === "privacy";

	return (
		<div className="min-h-[100svh] bg-white text-[#0F141D]">
			<header className="bg-white">
				<div className="page-gutter mx-auto flex h-[76px] max-w-4xl items-center justify-between gap-4">
					<a href="/" className="flex items-center" aria-label="str8 home">
						<img src="/images/str8-logo-dark.png" alt="str8" className="h-7 w-auto" />
					</a>
					<a href="/" className="btn-quiet">
						Back to str8sec.id
					</a>
				</div>
			</header>

			<main className="page-gutter mx-auto max-w-4xl py-12 sm:py-16">
				<h1 className="section-h2 text-[#0F141D]">
					{isPrivacy ? "Privacy Policy" : "Terms of Service"}
				</h1>
				<p className="mt-3 text-[15px] text-[#4B5565]">
					Effective December 26, 2026. Applies to str8sec.id and str8 Cloud (cloud.str8sec.id).
				</p>

				{isPrivacy ? (
					<article className="mt-10 space-y-8 rounded-[4px] bg-[#F2F5F9] p-6 text-[16px] leading-relaxed text-[#263040] sm:p-10">
						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Information We Collect</h2>
							<p>
								When you create an account or sign in to str8 Cloud, we collect your email address,
								display name, and (if you choose Google Sign-In) your Google account subject
								identifier (<code>sub</code>) and email verification status. We request only basic
								OpenID Connect scopes: <code>openid</code>, <code>email</code>, and{" "}
								<code>profile</code>.
							</p>
							<p>
								We also store workspace provisioning metadata such as workspace subdomain slug,
								operational status, timestamps, and encrypted per-workspace service secrets.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Endpoint Telemetry Privacy</h2>
							<p>
								The <code>soar-agent</code> endpoint agent transmits only file metadata (paths,
								permissions, ownership, timestamps, inode) and cryptographic hashes (MD5, SHA-1,
								SHA-256). Raw file contents are never uploaded to str8 Cloud or third-party threat
								intelligence services.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								How We Use Information &amp; Google User Data
							</h2>
							<p>
								We use account information strictly to authenticate your session, send transactional
								verification emails, provision and manage your isolated str8 Cloud workspace, and
								maintain platform security. We do not sell, rent, or use your personal information
								or Google user data for advertising, tracking, or training general-purpose AI
								models.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								Infrastructure &amp; Third-Party Processors
							</h2>
							<ul className="list-disc space-y-1.5 pl-5">
								<li>
									<strong>Cloudflare</strong>: edge DNS, TLS termination, static landing page
									hosting, and security filtering.
								</li>
								<li>
									<strong>Resend</strong>: delivery of transactional email verification messages
									from <code>noreply@str8sec.id</code>.
								</li>
								<li>
									<strong>Google Identity</strong>: optional OAuth 2.0 + PKCE authentication when
									you select Continue with Google.
								</li>
								<li>
									<strong>Optional user-configured providers</strong>: if you configure external
									threat intelligence feeds (for example VirusTotal, MalwareBazaar, AlienVault OTX,
									Google Safe Browsing, URLScan.io) or LLM providers inside your workspace, requests
									are sent directly using the API keys you supply.
								</li>
							</ul>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								Workspace Isolation, Retention &amp; Deletion
							</h2>
							<p>
								Each str8 Cloud workspace runs inside dedicated containers and isolated SQLite
								volumes under its own subdomain. Deleting a workspace from{" "}
								<code>cloud.str8sec.id</code> permanently removes its containers, data volumes,
								reverse-proxy route, and encrypted secrets. To request complete account deletion or
								data export, contact us using the email below.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Contact</h2>
							<p>
								For privacy questions, data access, or deletion requests, email{" "}
								<a
									href="mailto:raviarnankeren@gmail.com"
									className="font-medium text-[#005EA6] hover:underline"
								>
									raviarnankeren@gmail.com
								</a>
								.
							</p>
						</section>
					</article>
				) : (
					<article className="mt-10 space-y-8 rounded-[4px] bg-[#F2F5F9] p-6 text-[16px] leading-relaxed text-[#263040] sm:p-10">
						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								Self-Hosted License vs. str8 Cloud
							</h2>
							<p>
								The self-hosted str8 platform source code is open-source software distributed under
								the GNU General Public License v2.0 (GPL-2.0). These Terms of Service govern your
								use of the hosted <strong>str8sec.id</strong> website and{" "}
								<strong>str8 Cloud</strong> (<code>cloud.str8sec.id</code>) workspace service.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Acceptable Use</h2>
							<p>
								You may only enroll and monitor endpoints, domains, and networks that you own or
								have explicit written authorization to administer. You agree not to use str8 Cloud
								to host malware, conduct unauthorized scanning or attacks, abuse platform APIs,
								attempt to escape tenant container isolation, or interfere with other workspaces.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								Account Security &amp; Workspace Responsibility
							</h2>
							<p>
								You are responsible for safeguarding your account credentials, Google Sign-In
								access, enrolled agent tokens, and any third-party API keys stored inside your
								workspace. Active response actions (such as file quarantine or domain sinkholing)
								execute on your enrolled endpoints based on your configured policies and approvals.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">
								Beta Availability, Quotas &amp; Termination
							</h2>
							<p>
								str8 Cloud is currently operated as a limited-capacity beta service on an "as is"
								and "as available" basis without SLA guarantees. Workspace quotas, retention limits,
								and automatic idle hibernation may apply. We reserve the right to suspend or remove
								workspaces that violate these Terms or pose security risks to platform
								infrastructure.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Limitation of Liability</h2>
							<p>
								To the maximum extent permitted by applicable law, str8 and its maintainers are not
								liable for indirect, incidental, or consequential damages resulting from the use or
								inability to use str8 Cloud, including false-positive detections or automated
								containment actions configured by the user.
							</p>
						</section>

						<section className="space-y-2.5">
							<h2 className="text-[20px] font-bold text-[#0F141D]">Contact</h2>
							<p>
								Questions about these Terms can be sent to{" "}
								<a
									href="mailto:raviarnankeren@gmail.com"
									className="font-medium text-[#005EA6] hover:underline"
								>
									raviarnankeren@gmail.com
								</a>
								.
							</p>
						</section>
					</article>
				)}

				<div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#4B5565]">
					<div className="flex items-center gap-6">
						<a
							href="/privacy"
							className={isPrivacy ? "font-semibold text-[#0F141D]" : "hover:text-[#0F141D]"}
						>
							Privacy Policy
						</a>
						<a
							href="/terms"
							className={!isPrivacy ? "font-semibold text-[#0F141D]" : "hover:text-[#0F141D]"}
						>
							Terms of Service
						</a>
					</div>
					<a
						href="https://cloud.str8sec.id"
						className="inline-flex items-center gap-1.5 font-medium text-[#005EA6] hover:underline"
					>
						<span>Open str8 Cloud</span>
						<OuiIcon type="popout" size={13} />
					</a>
				</div>
			</main>
		</div>
	);
}
