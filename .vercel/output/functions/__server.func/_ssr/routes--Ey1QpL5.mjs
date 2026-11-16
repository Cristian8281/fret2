import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as GENRES, m as CATALOG } from "./router-DbsG1AgE.mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
import { r as formatTuning } from "./music-CiyABXCA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes--Ey1QpL5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)("");
	const [genre, setGenre] = (0, import_react.useState)("All");
	const featured = CATALOG.filter((s) => s.featured);
	const list = (0, import_react.useMemo)(() => {
		return CATALOG.filter((s) => genre === "All" || s.genre === genre);
	}, [genre]);
	function go(e) {
		e.preventDefault();
		const query = q.trim();
		if (!query) return;
		navigate({
			to: "/forge",
			search: { q: query }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden border-b border-border",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 opacity-40 fret-grid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-6xl px-4 py-16 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-[0.28em] text-amber",
						children: "THE RACK"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 max-w-3xl font-display text-5xl leading-[0.95] tracking-[0.06em] text-fg md:text-7xl",
						children: "Tabs that feel like a backline, not a spreadsheet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-muted",
						children: "Search any song. Pull a catalog classic or forge a working arrangement. Listen off-site. Edit everything."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: go,
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Generate a tab for any song…",
							className: "h-14 flex-1 rounded-md border border-border bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle focus:border-amber"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-14 rounded-md bg-amber px-6 font-display tracking-[0.16em] text-bg transition-transform duration-150 active:scale-[0.98]",
							children: "FORGE TAB"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/workshop",
								className: "rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline",
								children: "Create from scratch"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/tuner",
								className: "rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline",
								children: "Open tuner"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/my",
								className: "rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline",
								children: "My tabs"
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex items-end justify-between gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xs tracking-[0.24em] text-amber",
					children: "FEATURED"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl tracking-[0.06em]",
					children: "On the stand"
				})] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: featured.map((song) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SongCard, { song }, song.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 pb-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 flex flex-wrap gap-2",
				children: ["All", ...GENRES].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setGenre(g),
					className: genre === g ? "rounded-sm bg-amber px-3 py-2 text-sm text-bg" : "rounded-sm border border-border px-3 py-2 text-sm text-muted",
					children: g
				}, g))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3",
				children: list.map((song) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/tab/$slug",
					params: { slug: song.slug },
					className: "wood-panel flex flex-col gap-1 rounded-lg px-4 py-4 no-underline sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg tracking-[0.06em] text-fg",
						children: song.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-muted",
						children: song.artist
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3 text-xs text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: song.genre }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTuning(song.tuning) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["●".repeat(song.difficulty), "○".repeat(5 - song.difficulty)] })
						]
					})]
				}, song.id))
			})]
		})
	] });
}
function SongCard({ song }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/tab/$slug",
		params: { slug: song.slug },
		className: "wood-panel group block rounded-xl p-5 no-underline transition-transform duration-150 hover:-translate-y-0.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs text-subtle",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: song.genre }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: song.rating.toFixed(1) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-display text-2xl tracking-[0.05em] text-fg",
				children: song.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: song.artist
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-mono text-xs text-subtle",
				children: formatTuning(song.tuning)
			})
		]
	});
}
//#endregion
export { Home as component };
