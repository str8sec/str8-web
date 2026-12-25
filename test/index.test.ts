import { SELF } from "cloudflare:test";
import { expect, it } from "vite-plus/test";

it("serves health endpoint with security headers", async () => {
	const response = await SELF.fetch("https://str8sec.id/api/health");
	expect(response.status).toBe(200);
	expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
	expect(response.headers.get("X-Frame-Options")).toBe("DENY");
	expect(await response.json()).toEqual({ ok: true, service: "str8-web" });
});

it("redirects www.str8sec.id to str8sec.id", async () => {
	const response = await SELF.fetch("https://www.str8sec.id/some-path?x=1", {
		redirect: "manual",
	});
	expect(response.status).toBe(301);
	expect(response.headers.get("Location")).toBe("https://str8sec.id/some-path?x=1");
});

it("accepts valid cloud-interest requests and rejects reserved slugs", async () => {
	const okRes = await SELF.fetch("https://str8sec.id/api/cloud-interest", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ email: "ops@example.com", workspaceSlug: "acme-soc" }),
	});
	expect(okRes.status).toBe(200);
	const okBody = (await okRes.json()) as { ok: boolean; workspace: string };
	expect(okBody.ok).toBe(true);
	expect(okBody.workspace).toBe("acme-soc.str8sec.id");

	const reservedRes = await SELF.fetch("https://str8sec.id/api/cloud-interest", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ email: "ops@example.com", workspaceSlug: "app" }),
	});
	expect(reservedRes.status).toBe(400);
});
