import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AppShell } from "./app-shell-Cw9DeQ9B.mjs";
import { n as loadWiki, o as wikiSongs } from "./community-BpPTNH_h.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collab-B9gwwh1_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CollabPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const [songs, setSongs] = (0, import_react.useState)([]);
	const [latest, setLatest] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setSongs(wikiSongs());
		setLatest(loadWiki().slice(0, 12));
	}, []);
	const filtered = songs.filter((s) => `${s.title} ${s.artist}`.toLowerCase().includes(q.trim().toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl uppercase",
				children: "Collab"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: "Filter songs",
				className: "mt-6 h-11 w-full max-w-md rounded-sm border border-border bg-surface px-3 text-sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 overflow-hidden rounded-sm border border-border",
				children: [filtered.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/tab/$slug",
					params: { slug: s.key },
					className: "grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border px-4 py-3 no-underline last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xl uppercase leading-tight text-fg",
						children: s.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-muted",
						children: s.artist
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right font-mono text-xs text-subtle",
						children: [
							s.versions,
							" ",
							s.versions === 1 ? "chart" : "charts",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block",
								children: s.topRating.toFixed(1)
							})
						]
					})]
				}, s.key)), !filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-8 text-sm text-muted",
					children: "No published charts yet."
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-display text-3xl uppercase",
				children: "Just in"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-2 sm:grid-cols-2",
				children: latest.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/tab/$slug",
					params: { slug: v.tab.slug || v.songKey },
					search: { v: v.id },
					className: "rounded-sm border border-border bg-bg px-4 py-3 no-underline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg uppercase text-fg",
							children: v.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted",
							children: [
								v.author,
								" · ",
								v.rating.toFixed(1)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-subtle",
							children: v.note
						})
					]
				}, v.id))
			})
		]
	}) });
}
//#endregion
export { CollabPage as component };
