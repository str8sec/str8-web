import { basename } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Plugin, runnerImport } from "vite";
import { defineConfig } from "vite-plus";

const ROOT = '<div id="root"></div>';

/** Puts the rendered page into each HTML file, so crawlers can read it without JavaScript. */
function prerender(): Plugin {
	return {
		name: "str8-prerender",
		async transformIndexHtml(html, { filename }) {
			if (!html.includes(ROOT)) throw new Error(`${filename} has no empty #root to fill`);
			const { module } =
				await runnerImport<typeof import("./src/prerender.tsx")>("./src/prerender.tsx");
			// The file name, because `path` differs between the dev server and a build.
			const name = basename(filename, ".html");
			const page = module.render(name === "index" ? "/" : `/${name}`);
			return html.replace(ROOT, () => `<div id="root">${page}</div>`);
		},
	};
}

export default defineConfig({
	plugins: [cloudflare(), react(), tailwindcss(), prerender()],
	environments: {
		client: {
			build: {
				rollupOptions: { input: ["index.html", "privacy.html", "terms.html", "404.html"] },
			},
		},
	},
	fmt: { useTabs: true },
	lint: {
		options: { typeAware: true, typeCheck: true },
	},
});
