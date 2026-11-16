import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as saveUserTab, g as getBySlug, r as Route$1, s as findTab } from "./router-DbsG1AgE.mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
import { n as TUNINGS, s as slugify } from "./music-CiyABXCA.mjs";
import { n as tabToAscii, t as TabStaff } from "./ascii-C2QtnWKg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workshop-BhKSHRT2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function blankTab(partial) {
	const title = partial?.title ?? "Untitled tab";
	const artist = partial?.artist ?? "You";
	const slug = partial?.slug ?? slugify(`${title}-${Date.now()}`);
	return {
		id: partial?.id ?? `user-${slug}`,
		slug,
		title,
		artist,
		genre: partial?.genre ?? "Original",
		difficulty: partial?.difficulty ?? 2,
		tuning: partial?.tuning ?? [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: partial?.capo ?? 0,
		key: partial?.key ?? "E",
		bpm: partial?.bpm ?? 100,
		timeSig: partial?.timeSig ?? [4, 4],
		techniques: partial?.techniques ?? [],
		rating: 0,
		votes: 0,
		source: "user",
		comments: [],
		tracks: partial?.tracks ?? [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Section A",
				cols: Array.from({ length: 8 }, () => ({
					d: 4,
					n: []
				}))
			}]
		}]
	};
}
var TECHS = [
	"h",
	"p",
	"b",
	"r",
	"su",
	"sd",
	"vib",
	"pm",
	"nh",
	"t",
	"x"
];
function WorkshopPage() {
	const { id } = Route$1.useSearch();
	const seeded = (id ? getBySlug(id) : void 0) ?? blankTab();
	const [tab, setTab] = (0, import_react.useState)(seeded);
	(0, import_react.useEffect)(() => {
		if (!id) return;
		const found = findTab(id);
		if (found) setTab(found);
	}, [id]);
	const [col, setCol] = (0, import_react.useState)(0);
	const [stringIdx, setStringIdx] = (0, import_react.useState)(0);
	const [tech, setTech] = (0, import_react.useState)([]);
	const [saved, setSaved] = (0, import_react.useState)("");
	const cols = tab.tracks[0]?.sections[0]?.cols ?? [];
	function updateCols(next) {
		setTab((prev) => {
			const tracks = prev.tracks.map((tr, i) => i === 0 ? {
				...tr,
				sections: [{
					...tr.sections[0],
					name: tr.sections[0]?.name ?? "Section A",
					cols: next
				}]
			} : tr);
			return {
				...prev,
				tracks
			};
		});
	}
	function placeNote(fret) {
		updateCols(cols.map((c, i) => {
			if (i !== col) return c;
			const others = c.n.filter((n) => n.s !== stringIdx);
			const note = {
				s: stringIdx,
				f: fret,
				t: tech.length ? tech : void 0
			};
			return {
				...c,
				n: [...others, note]
			};
		}));
	}
	function addMeasure() {
		updateCols([...cols, ...Array.from({ length: 4 }, () => ({
			d: 4,
			n: []
		}))]);
	}
	function exportAscii() {
		const blob = new Blob([tabToAscii(tab)], { type: "text/plain" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${tab.slug || "tab"}.txt`;
		a.click();
		URL.revokeObjectURL(url);
	}
	const frets = (0, import_react.useMemo)(() => Array.from({ length: 13 }, (_, i) => i), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-[0.24em] text-amber",
				children: "WORKSHOP"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-4xl tracking-[0.05em]",
				children: "Build the chart"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs text-subtle",
						children: ["Title", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: tab.title,
							onChange: (e) => setTab({
								...tab,
								title: e.target.value
							}),
							className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs text-subtle",
						children: ["Artist", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: tab.artist,
							onChange: (e) => setTab({
								...tab,
								artist: e.target.value
							}),
							className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs text-subtle",
						children: ["Tuning", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: Object.keys(TUNINGS).find((k) => TUNINGS[k].join() === tab.tuning.join()) ?? "Standard",
							onChange: (e) => setTab({
								...tab,
								tuning: TUNINGS[e.target.value] ?? tab.tuning
							}),
							className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm",
							children: Object.keys(TUNINGS).filter((k) => (TUNINGS[k]?.length ?? 0) === 6).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: k }, k))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs text-subtle",
						children: ["BPM", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							value: tab.bpm,
							onChange: (e) => setTab({
								...tab,
								bpm: Number(e.target.value) || 100
							}),
							className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 wood-panel rounded-xl p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
						tab,
						activeCol: col,
						onColClick: setCol
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-subtle",
						children: [
							"Column ",
							col + 1,
							" · String ",
							stringIdx + 1,
							" (",
							tab.tuning[stringIdx],
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: tab.tuning.map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStringIdx(i),
							className: stringIdx === i ? "h-10 rounded-sm bg-amber px-3 text-sm text-bg" : "h-10 rounded-sm border border-border px-3 text-sm",
							children: name.replace(/\d+$/, "")
						}, name + i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex min-w-max gap-1",
							children: frets.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => placeNote(f),
								className: "h-12 min-w-11 rounded-sm border border-border bg-bg-elevated font-mono text-sm",
								children: f
							}, f))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: TECHS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTech((curr) => curr.includes(t) ? curr.filter((x) => x !== t) : [...curr, t]),
							className: tech.includes(t) ? "h-10 rounded-sm bg-amber px-3 font-mono text-xs text-bg" : "h-10 rounded-sm border border-border px-3 font-mono text-xs",
							children: t
						}, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: addMeasure,
								className: "h-11 rounded-md border border-border px-4 text-sm",
								children: "Add measure"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									saveUserTab(tab);
									setSaved("Saved to this device.");
								},
								className: "h-11 rounded-md bg-amber px-4 font-display tracking-[0.12em] text-bg",
								children: "SAVE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: exportAscii,
								className: "h-11 rounded-md border border-border px-4 text-sm",
								children: "Export ASCII"
							})
						]
					}),
					saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: saved
					}) : null
				]
			})
		]
	}) });
}
//#endregion
export { WorkshopPage as component };
