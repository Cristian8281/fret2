import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as loadUserTabs, s as deleteUserTab, t as CATALOG, v as loadFavorites, y as loadRecent } from "./gate-session-marker-CVebZ27w.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { m as StageSpinner } from "./router-CVP6SGLT.mjs";
import { n as useAccount, t as NeedAccount } from "./need-account-P8GBVylT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-uICoJEcH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyPage() {
	const { user, isPending } = useAccount();
	const [tick, setTick] = (0, import_react.useState)(0);
	const [ready, setReady] = (0, import_react.useState)(false);
	const favs = (0, import_react.useMemo)(() => ready ? loadFavorites() : [], [tick, ready]);
	const recent = (0, import_react.useMemo)(() => ready ? loadRecent() : [], [tick, ready]);
	const mine = (0, import_react.useMemo)(() => ready ? loadUserTabs() : [], [tick, ready]);
	(0, import_react.useEffect)(() => {
		setReady(true);
	}, []);
	function resolve(id) {
		return mine.find((t) => t.id === id) || CATALOG.find((t) => t.id === id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl",
				children: "My tabs"
			}),
			isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageSpinner, { className: "mt-8 h-32 rounded-sm border border-border" }) : null,
			!isPending && !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeedAccount, { line: "Sign in to keep charts on this account." })
			}) : null,
			!isPending && user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Favorites",
					children: favs.length ? favs.map((id) => {
						const s = resolve(id);
						return s ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { song: s }, id) : null;
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Star a tab to keep it here." })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Recent",
					children: recent.length ? recent.map((id) => {
						const s = resolve(id);
						return s ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { song: s }, id) : null;
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { text: "Open a tab and it shows up here." })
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
			] }) : null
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
