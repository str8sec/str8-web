import { describe, expect, it } from "vite-plus/test";
import {
	RESERVED_SLUGS,
	validateEmail,
	validateSelfHostUrl,
	validateWorkspaceSlug,
} from "../src/lib/routing.ts";

describe("validateWorkspaceSlug", () => {
	it("accepts clean new workspace slugs", () => {
		expect(validateWorkspaceSlug("Acme-SOC", { allowReserved: false })).toEqual({
			ok: true,
			slug: "acme-soc",
			url: "https://acme-soc.str8sec.id",
		});
	});

	it("strips trailing .str8sec.id and scheme", () => {
		expect(validateWorkspaceSlug("https://blue-team.str8sec.id/")).toEqual({
			ok: true,
			slug: "blue-team",
			url: "https://blue-team.str8sec.id",
		});
	});

	it("rejects reserved slugs for new cloud workspace signup", () => {
		for (const slug of RESERVED_SLUGS) {
			expect(validateWorkspaceSlug(slug, { allowReserved: false }).ok).toBe(false);
		}
	});

	it("allows existing reserved slugs in the login workspace launcher", () => {
		expect(validateWorkspaceSlug("app", { allowReserved: true })).toEqual({
			ok: true,
			slug: "app",
			url: "https://app.str8sec.id",
		});
	});

	it("rejects invalid characters, short names, double hyphens, and nested subdomains", () => {
		for (const bad of ["", "ab", "-abc", "abc-", "a--b", "sub.acme", "acme_team"]) {
			expect(validateWorkspaceSlug(bad, { allowReserved: false }).ok).toBe(false);
		}
	});
});

describe("validateSelfHostUrl", () => {
	it("prepends https:// for domains and http:// for localhost", () => {
		expect(validateSelfHostUrl("str8.company.com")).toEqual({
			ok: true,
			url: "https://str8.company.com",
		});
		expect(validateSelfHostUrl("localhost:3000")).toEqual({
			ok: true,
			url: "http://localhost:3000",
		});
		expect(validateSelfHostUrl("https://soc.example.org/login?x=1")).toEqual({
			ok: true,
			url: "https://soc.example.org",
		});
	});

	it("rejects dangerous schemes and credentials", () => {
		for (const bad of [
			"",
			"javascript:alert(1)",
			"data:text/html,hi",
			"https://user:pass@str8.example.com",
			"not-a-domain",
		]) {
			expect(validateSelfHostUrl(bad).ok).toBe(false);
		}
	});
});

describe("validateEmail", () => {
	it("accepts valid email addresses and rejects malformed ones", () => {
		expect(validateEmail("ops@example.com")).toBe(true);
		expect(validateEmail("sec+team@acme.co.id")).toBe(true);
		expect(validateEmail("bad-email")).toBe(false);
		expect(validateEmail("a@b")).toBe(false);
		expect(validateEmail("")).toBe(false);
	});
});
