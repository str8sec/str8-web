import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App.tsx";

/** Must render the same tree as main.tsx, or hydration will not match. */
export function render(path: string): string {
	return renderToString(
		<StrictMode>
			<App path={path} />
		</StrictMode>,
	);
}
