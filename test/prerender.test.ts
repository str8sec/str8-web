import { expect, it } from "vite-plus/test";
import { render } from "../src/prerender.tsx";

it("puts the landing page copy in the HTML", () => {
	const html = render("/");
	expect(html).toContain("Malware lands.");
	expect(html).toContain("What is str8?");
	expect(html).toContain("It flagged 27 of 30 known malware hashes");
});

it("renders each page at its own path and nothing else", () => {
	expect(render("/privacy")).toContain("Privacy Policy");
	expect(render("/terms/")).toContain("Terms of Service");
	expect(render("/404")).toContain("There’s no page here");
	expect(render("/wp-login.php")).toContain("There’s no page here");
});
