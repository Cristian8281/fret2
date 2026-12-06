import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AppShell } from "./app-shell-BKXXPw4P.mjs";
import { n as TONE_PATCHES } from "./tones-DP5eKCNC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tone-DaYfq2rX.js
var import_jsx_runtime = require_jsx_runtime();
function Knob({ label, value }) {
	const deg = -120 + value / 10 * 240;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-16 flex-col items-center gap-1",
		title: label,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative size-12 rounded-full border border-border bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-1/2 top-1.5 h-3 w-px origin-bottom bg-fg",
					style: { transform: `translateX(-50%) rotate(${deg}deg)` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] text-subtle",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap text-[10px] text-muted",
				children: label
			})
		]
	});
}
function PatchCard({ patch }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "ff-card rounded-sm border border-border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl uppercase",
				children: patch.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: patch.use
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xs text-subtle",
				children: patch.amp
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-subtle",
				children: patch.chain.join(" → ")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: patch.knobs.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: k.label,
					value: k.value
				}, k.id))
			})
		]
	});
}
function TonePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl uppercase",
			children: "Tone"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-4 lg:grid-cols-2",
			children: TONE_PATCHES.map((patch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PatchCard, { patch }, patch.id))
		})]
	}) });
}
//#endregion
export { TonePage as component };
