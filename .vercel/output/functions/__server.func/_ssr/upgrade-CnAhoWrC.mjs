import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AppShell } from "./app-shell-BodHbJJ4.mjs";
import { n as loadPlan, r as savePlan } from "./plan-D0IFHgOK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upgrade-CnAhoWrC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UpgradePage() {
	const navigate = useNavigate();
	const [plan, setPlan] = (0, import_react.useState)("free");
	(0, import_react.useEffect)(() => {
		setPlan(loadPlan());
	}, []);
	function goPremium() {
		savePlan("premium");
		setPlan("premium");
		navigate({ to: "/tone" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl uppercase",
			children: "Plans"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 grid gap-4 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-sm border border-border bg-bg p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-wide text-subtle",
						children: "Free"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-3xl uppercase",
						children: "Stage"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-2xl",
						children: "$0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Dial tuner" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Digital tuner" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Classical tuner" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Catalog, workshop, metronome" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-xs text-subtle",
						children: plan === "free" ? "Current plan" : ""
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-sm border border-amber bg-bg p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-wide text-amber",
						children: "Premium"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-3xl uppercase",
						children: "Booth"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-2xl",
						children: "$5 / mo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Strobe, pedal, clip-on" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "VU, ring, lights, fork" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Everything in Free" })
						]
					}),
					plan === "premium" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm text-amber",
						children: "Premium is on."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPremium,
						className: "ff-btn mt-6 h-11 w-full rounded-sm bg-amber font-display uppercase text-bg",
						children: "Upgrade"
					})
				]
			})]
		})]
	}) });
}
//#endregion
export { UpgradePage as component };
