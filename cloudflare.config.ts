import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/worker.ts" with { type: "cf-worker" };

export default defineConfig({
	accountId: "2b3eaa35011cad88c139bf25024107db",
	worker: {
		name: "str8-web",
		compatibilityDate: "2026-11-27",
		entrypoint,
		domains: ["str8sec.id", "www.str8sec.id"],
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
