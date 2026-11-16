import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, i as Play, r as Star } from "../_libs/lucide-react.mjs";
import { c as loadFavorites, d as pushRecent, f as saveUserTab, g as getBySlug, n as Route, p as toggleFavorite, s as findTab } from "./router-DbsG1AgE.mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
import { r as formatTuning, t as TECH_LEGEND } from "./music-CiyABXCA.mjs";
import { n as tabToAscii, t as TabStaff } from "./ascii-C2QtnWKg.mjs";
import { t as TabPlayerEngine } from "./audio-68d08BCi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-BzuSPJq4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function listenUrl(title, artist) {
	return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} ${artist} official`)}`;
}
function TabPage() {
	const { slug } = Route.useParams();
	const catalogHit = getBySlug(slug);
	const [tab, setTab] = (0, import_react.useState)(catalogHit);
	const engine = (0, import_react.useRef)(new TabPlayerEngine());
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [tempo, setTempo] = (0, import_react.useState)(tab?.bpm ?? 100);
	const [col, setCol] = (0, import_react.useState)(-1);
	const [ascii, setAscii] = (0, import_react.useState)(false);
	const [loop, setLoop] = (0, import_react.useState)(false);
	const [trackIndex, setTrackIndex] = (0, import_react.useState)(0);
	const [fav, setFav] = (0, import_react.useState)(false);
	const [legend, setLegend] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const found = findTab(slug) ?? catalogHit;
		setTab(found);
		if (!found) return;
		setTempo(found.bpm);
		setFav(loadFavorites().includes(found.id));
		pushRecent(found.id);
		const e = engine.current;
		e.onTick = (head) => setCol(head.colIndex);
		return () => e.stop();
	}, [slug, catalogHit?.id]);
	const asciiText = (0, import_react.useMemo)(() => tab ? tabToAscii(tab, trackIndex) : "", [tab, trackIndex]);
	if (!tab) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "No tab on the stand"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "That arrangement isn’t in the rack yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 inline-block text-amber",
				children: "Back to the rack"
			})
		]
	}) });
	const song = tab;
	async function togglePlay() {
		const e = engine.current;
		if (playing) {
			e.stop();
			setPlaying(false);
			return;
		}
		setPlaying(true);
		await e.play(song, {
			tempo,
			trackIndex,
			loop,
			startCol: col >= 0 ? col : 0
		});
		if (!e.playing) setPlaying(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs tracking-[0.24em] text-amber",
						children: tab.genre.toUpperCase()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 font-display text-4xl tracking-[0.05em] md:text-5xl",
						children: tab.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: tab.artist
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: listenUrl(tab.title, tab.artist),
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-11 items-center rounded-md bg-amber px-4 font-display tracking-[0.12em] text-bg no-underline",
							children: "LISTEN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/workshop",
							search: { id: tab.id },
							className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
							children: "Edit"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFav(toggleFavorite(tab.id).includes(tab.id)),
							className: "inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								className: "size-4",
								fill: fav ? "var(--ff-amber)" : "none"
							}), fav ? "Saved" : "Save"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Tuning",
						value: formatTuning(tab.tuning)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Capo",
						value: tab.capo ? `Fret ${tab.capo}` : "None"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Key",
						value: tab.key
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Tempo",
						value: `${tab.bpm} BPM`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Difficulty",
						value: `${tab.difficulty} / 5`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Source",
						value: tab.source
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 wood-panel rounded-xl p-3 md:p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void togglePlay(),
							className: "inline-flex size-11 items-center justify-center rounded-md bg-amber text-bg",
							"aria-label": playing ? "Pause" : "Play",
							children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs text-muted",
							children: [
								"Tempo",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 40,
									max: 180,
									value: tempo,
									onChange: (e) => setTempo(Number(e.target.value))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-fg",
									children: tempo
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: loop,
								onChange: (e) => setLoop(e.target.checked)
							}), "Loop"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAscii((v) => !v),
							className: "rounded-sm border border-border px-3 py-2 text-xs",
							children: ascii ? "Graphical" : "ASCII"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLegend((v) => !v),
							className: "rounded-sm border border-border px-3 py-2 text-xs",
							children: "Legend"
						}),
						tab.tracks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: trackIndex,
							onChange: (e) => setTrackIndex(Number(e.target.value)),
							className: "h-10 rounded-md border border-border bg-surface px-2 text-xs",
							children: tab.tracks.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: i,
								children: t.name
							}, t.id))
						}) : null
					]
				}), ascii ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto rounded-md bg-bg p-4 font-mono text-xs text-fg",
					children: asciiText
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
					tab,
					trackIndex,
					activeCol: col,
					onColClick: setCol
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-subtle",
				children: "Educational excerpt. Accuracy varies — edit freely. Playback is a synthesized arrangement, not the original recording."
			}),
			legend ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4",
				children: TECH_LEGEND.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md border border-border px-3 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-amber",
						children: item.mark
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-muted",
						children: item.label
					})]
				}, item.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-[0.06em]",
						children: "Bench notes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3",
						children: [tab.comments.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-subtle",
								children: [
									c.author,
									" · ",
									c.at
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: c.text
							})]
						}, i)), !tab.comments.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "No notes yet."
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 text-sm text-amber",
						onClick: () => {
							const text = window.prompt("Add a bench note");
							if (!text) return;
							const next = {
								...tab,
								comments: [...tab.comments, {
									author: "You",
									text,
									at: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
								}]
							};
							saveUserTab(next);
						},
						children: "Add a note"
					})
				]
			})
		]
	}) });
}
function Meta({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-surface px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-subtle",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-mono text-sm",
			children: value
		})]
	});
}
//#endregion
export { TabPage as component };
