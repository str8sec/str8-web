import { env } from "cloudflare:workers";
import { validateEmail, validateWorkspaceSlug } from "./lib/routing.ts";

const MAX_BODY_BYTES = 4096;

interface WorkerEnv {
	ASSETS?: { fetch(request: Request): Promise<Response> };
}

const SECURITY_HEADERS: Record<string, string> = {
	"Strict-Transport-Security": "max-age=31536000; includeSubDomains",
	"X-Content-Type-Options": "nosniff",
	"X-Frame-Options": "DENY",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy": "camera=(), microphone=(), geolocation=()",
	"Content-Security-Policy": [
		"default-src 'self'",
		// Vite's dev server injects an inline preamble; production stays strict.
		`script-src 'self'${import.meta.env.DEV ? " 'unsafe-inline'" : ""}`,
		"style-src 'self' 'unsafe-inline'",
		"font-src 'self'",
		"img-src 'self' data:",
		"connect-src 'self'",
		"frame-ancestors 'none'",
		"base-uri 'self'",
		"form-action 'self'",
	].join("; "),
};

function withSecurityHeaders(response: Response): Response {
	const headers = new Headers(response.headers);
	for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
		headers.set(key, value);
	}
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}

function jsonResponse(payload: unknown, status = 200): Response {
	return withSecurityHeaders(
		new Response(JSON.stringify(payload), {
			status,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "no-store",
			},
		}),
	);
}

async function readBoundedJson(
	request: Request,
): Promise<
	{ ok: true; data: Record<string, unknown> } | { ok: false; error: string; status: number }
> {
	const contentLength = Number(request.headers.get("content-length") ?? "0");
	if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
		return { ok: false, error: "Request body exceeds 4 KB limit.", status: 413 };
	}
	const text = await request.text();
	if (text.length > MAX_BODY_BYTES) {
		return { ok: false, error: "Request body exceeds 4 KB limit.", status: 413 };
	}
	try {
		const parsed: unknown = JSON.parse(text);
		if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
			return { ok: false, error: "Expected a JSON object.", status: 400 };
		}
		return { ok: true, data: parsed as Record<string, unknown> };
	} catch {
		return { ok: false, error: "Invalid JSON payload.", status: 400 };
	}
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (url.hostname === "www.str8sec.id") {
			url.hostname = "str8sec.id";
			return withSecurityHeaders(Response.redirect(url.toString(), 301));
		}

		if (url.pathname === "/api/health" && (request.method === "GET" || request.method === "HEAD")) {
			return jsonResponse({ ok: true, service: "str8-web" }, 200);
		}

		if (url.pathname === "/api/cloud-interest") {
			if (request.method !== "POST") {
				return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
			}
			const parsed = await readBoundedJson(request);
			if (!parsed.ok) {
				return jsonResponse({ ok: false, error: parsed.error }, parsed.status);
			}
			const email =
				typeof parsed.data.email === "string" ? parsed.data.email.trim().toLowerCase() : "";
			if (!validateEmail(email)) {
				return jsonResponse({ ok: false, error: "Please enter a valid work email address." }, 400);
			}

			const rawSlug =
				typeof parsed.data.workspaceSlug === "string" ? parsed.data.workspaceSlug.trim() : "";
			let workspace: string | null = null;
			if (rawSlug) {
				const check = validateWorkspaceSlug(rawSlug, { allowReserved: false });
				if (!check.ok) {
					return jsonResponse({ ok: false, error: check.error }, 400);
				}
				workspace = `${check.slug}.str8sec.id`;
			}

			return jsonResponse(
				{
					ok: true,
					workspace,
					status: "early_access_queued",
					message: workspace
						? `Early access request received for ${workspace}. Phase 2 isolated provisioning is rolling out soon.`
						: "Early access request received. Phase 2 isolated provisioning is rolling out soon.",
				},
				200,
			);
		}

		const assets = (env as WorkerEnv).ASSETS;
		if (!assets) {
			return jsonResponse({ ok: false, error: "Static assets binding is unavailable." }, 500);
		}

		const assetResponse = await assets.fetch(request);
		return withSecurityHeaders(assetResponse);
	},
} satisfies ExportedHandler;
