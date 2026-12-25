export const CLOUD_DOMAIN = "str8sec.id";

export const RESERVED_SLUGS = [
	"www",
	"app",
	"agent",
	"flow",
	"cloud",
	"docs",
	"api",
	"auth",
	"status",
	"demo",
	"admin",
	"mail",
	"staging",
	"cdn",
	"static",
	"assets",
	"support",
	"billing",
] as const;

const RESERVED_SLUG_SET = new Set<string>(RESERVED_SLUGS);
const WORKSPACE_SLUG_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;
const NEW_WORKSPACE_SLUG_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ValidationResult<T> =
	| ({ ok: true } & T)
	| { ok: false; error: string };

export function normalizeWorkspaceInput(raw: string): string {
	let value = raw.trim().toLowerCase();
	value = value.replace(/^https?:\/\//, "");
	value = value.split("/")[0] ?? "";
	value = value.split("?")[0] ?? "";
	value = value.split("#")[0] ?? "";
	if (value.endsWith(`.${CLOUD_DOMAIN}`)) {
		value = value.slice(0, -(CLOUD_DOMAIN.length + 1));
	}
	return value;
}

export function validateWorkspaceSlug(
	raw: string,
	options: { allowReserved?: boolean } = {},
): ValidationResult<{ slug: string; url: string }> {
	const slug = normalizeWorkspaceInput(raw);
	if (!slug) {
		return { ok: false, error: "Workspace name is required." };
	}
	if (slug.includes(".")) {
		return {
			ok: false,
			error: "Enter only a single subdomain label (letters, numbers, hyphens).",
		};
	}
	if (slug.includes("--")) {
		return { ok: false, error: "Workspace name cannot contain consecutive hyphens." };
	}
	const allowReserved = options.allowReserved ?? false;
	const pattern = allowReserved ? WORKSPACE_SLUG_RE : NEW_WORKSPACE_SLUG_RE;
	if (!pattern.test(slug)) {
		return {
			ok: false,
			error: "Use 3 to 30 lowercase letters, numbers, or hyphens (start and end alphanumeric).",
		};
	}
	if (!allowReserved && RESERVED_SLUG_SET.has(slug)) {
		return {
			ok: false,
			error: `"${slug}" is a reserved platform subdomain. Pick a different team name.`,
		};
	}
	return { ok: true, slug, url: `https://${slug}.${CLOUD_DOMAIN}` };
}

export function validateSelfHostUrl(raw: string): ValidationResult<{ url: string }> {
	const trimmed = raw.trim();
	if (!trimmed) {
		return { ok: false, error: "Enter your self-hosted str8 instance URL." };
	}
	if (/^(javascript|data|vbscript|file|ftp|mailto):/i.test(trimmed)) {
		return { ok: false, error: "Only http:// and https:// URLs are supported." };
	}
	if (/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
		return { ok: false, error: "Only http:// and https:// URLs are supported." };
	}

	const hasScheme = /^https?:\/\//i.test(trimmed);
	const isLocal = /^(localhost|127\.0\.0\.1)(:|\/|$)/i.test(trimmed);
	const candidate = hasScheme ? trimmed : `${isLocal ? "http" : "https"}://${trimmed}`;

	let parsed: URL;
	try {
		parsed = new URL(candidate);
	} catch {
		return { ok: false, error: "Enter a valid hostname or URL (for example str8.company.com)." };
	}

	if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
		return { ok: false, error: "Only http:// and https:// URLs are supported." };
	}
	if (parsed.username || parsed.password) {
		return { ok: false, error: "Remove embedded credentials from the URL." };
	}
	if (!parsed.hostname) {
		return { ok: false, error: "Instance hostname is missing." };
	}
	if (!parsed.hostname.includes(".") && parsed.hostname !== "localhost") {
		return { ok: false, error: "Enter a full domain name or localhost." };
	}

	return { ok: true, url: parsed.origin };
}

export function validateEmail(raw: string): boolean {
	const trimmed = raw.trim();
	if (!trimmed || trimmed.length > 254) return false;
	return EMAIL_RE.test(trimmed);
}
