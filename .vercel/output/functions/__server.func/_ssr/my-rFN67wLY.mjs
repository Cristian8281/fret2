import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as loadFavorites, l as loadRecent, m as CATALOG, o as deleteUserTab, u as loadUserTabs } from "./router-DbsG1AgE.mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-rFN67wLY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyPage() {
	const [tick, setTick] = (0, import_react.useState)(0);
	const favs = (0, import_react.useMemo)(() => loadFavorites(), [tick]);
	const recent = (0, import_react.useMemo)(() => loadRecent(), [tick]);
	const mine = (0, import_react.useMemo)(() => loadUserTabs(), [tick]);
	function resolve(id) {
		return mine.find((t) => t.id === id) || CATALOG.find((t) => t.id === id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-[0.24em] text-amber",
				children: "CASE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-5xl tracking-[0.05em]",
				children: "My tabs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "Favorites, recents, and charts you forged — stored on this device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "On the nail",
				children: favs.length ? favs.map((id) => {
					const s = resolve(id);
					return s ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { song: s }, id) : null;
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Star a chart and it lands here." })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Recently opened",
				children: recent.length ? recent.map((id) => {
					const s = resolve(id);
					return s ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { song: s }, id) : null;
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Open a tab and the trail starts." })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Workshop drafts",
				children: mine.length ? mine.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { song: s }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-10 shrink-0 text-xs text-muted",
						onClick: () => {
							deleteUserTab(s.id);
							setTick((n) => n + 1);
						},
						children: "Remove"
					})]
				}, s.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Nothing saved from the workshop yet." })
			})
		]
	}) });
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl tracking-[0.06em]",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-2",
			children
		})]
	});
}
function Row({ song }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/tab/$slug",
		params: { slug: song.slug },
		className: "flex-1 rounded-lg border border-border bg-surface px-4 py-3 no-underline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-display tracking-[0.05em] text-fg",
			children: song.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm text-muted",
			children: song.artist
		})]
	});
}
function Empty({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-subtle",
		children: text
	});
}
//#endregion
export { MyPage as component };
