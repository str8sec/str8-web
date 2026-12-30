import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./index.css";

const rootEl = document.getElementById("root");
if (rootEl) {
	hydrateRoot(
		rootEl,
		<StrictMode>
			<App path={window.location.pathname} />
		</StrictMode>,
	);
}
