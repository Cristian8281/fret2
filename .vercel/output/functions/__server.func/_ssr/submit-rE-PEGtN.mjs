import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as saveUserTab } from "./gate-session-marker-CVebZ27w.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { f as Route$13 } from "./router-CVBGRncN.mjs";
import { t as blankTab } from "./blank-DQNas0PF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/submit-rE-PEGtN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PENDING = "fretforge.pending-tab";
function SubmitPage() {
	const search = Route$13.useSearch();
	const navigate = useNavigate();
	const [title, setTitle] = (0, import_react.useState)(search.title ?? "");
	const [artist, setArtist] = (0, import_react.useState)(search.artist ?? "");
	const [ownership, setOwnership] = (0, import_react.useState)("I wrote this notation");
	const [attribution, setAttribution] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	function save(e) {
		e.preventDefault();
		if (!title.trim() || !artist.trim() || !attribution.trim()) {
			setError("Title, artist, and attribution are required.");
			return;
		}
		let base;
		try {
			const raw = localStorage.getItem(PENDING);
			if (raw) base = JSON.parse(raw);
		} catch {
			base = void 0;
		}
		const tab = blankTab({
			...base ?? {},
			title: title.trim(),
			artist: artist.trim(),
			source: "user",
			ownership,
			attribution: attribution.trim(),
			accuracy: "needs-review",
			accuracyNote: "User submission. Needs review."
		});
		saveUserTab(tab);
		localStorage.removeItem(PENDING);
		navigate({
			to: "/workshop",
			search: { id: tab.id }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: save,
		className: "mx-auto max-w-xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Submit a full tab"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Your notation stays in this browser. Say who owns it. Do not paste a tab copied from another site."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block text-sm",
				children: ["Title", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: title,
					onChange: (e) => setTitle(e.target.value),
					className: "mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: ["Artist", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: artist,
					onChange: (e) => setArtist(e.target.value),
					className: "mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: ["Ownership", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: ownership,
					onChange: (e) => setOwnership(e.target.value),
					className: "mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "I wrote this notation" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Traditional / public domain" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "I have permission to share this" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: ["Attribution", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: attribution,
					onChange: (e) => setAttribution(e.target.value),
					placeholder: "Your name, or the traditional source",
					className: "mt-1 h-11 w-full rounded-sm border border-border bg-bg px-3"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-crimson",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "mt-6 h-11 rounded-md bg-amber px-4 text-sm text-bg",
				children: "Save and open the workshop"
			})
		]
	}) });
}
//#endregion
export { SubmitPage as component };
