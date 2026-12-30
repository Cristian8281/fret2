import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as saveUserTab, c as findTab, d as getBySlug } from "./gate-session-marker-CVebZ27w.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { r as publishVersion } from "./community-B0KYyNc_.mjs";
import { _ as TUNINGS, u as Route$7 } from "./router-fv1PzkZN.mjs";
import { t as TabStaff } from "./tab-staff-BeBUO_Tl.mjs";
import { t as blankTab } from "./blank-L1PM54QH.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workshop-DN_ozcNa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	const { id } = Route$7.useSearch();
	const navigate = useNavigate();
	const [tab, setTab] = (0, import_react.useState)(() => (id ? getBySlug(id) : void 0) ?? blankTab());
	const [col, setCol] = (0, import_react.useState)(0);
	const [stringIdx, setStringIdx] = (0, import_react.useState)(0);
	const [sectionIdx, setSectionIdx] = (0, import_react.useState)(0);
	const [tech, setTech] = (0, import_react.useState)([]);
	const [saved, setSaved] = (0, import_react.useState)("");
	const [author, setAuthor] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [license, setLicense] = (0, import_react.useState)("my chart");
	const [kind, setKind] = (0, import_react.useState)("chart");
	(0, import_react.useEffect)(() => {
		if (!id) return;
		const found = findTab(id) ?? getBySlug(id);
		if (found) {
			setTab(found);
			setCol(0);
			setSectionIdx(0);
		}
	}, [id]);
	const sections = tab.tracks[0]?.sections ?? [];
	const cols = sections[sectionIdx]?.cols ?? sections[0]?.cols ?? [];
	const viewTab = {
		...tab,
		tracks: tab.tracks.map((tr, i) => i === 0 ? {
			...tr,
			sections: [tr.sections[sectionIdx] ?? tr.sections[0] ?? {
				name: "Section A",
				cols
			}]
		} : tr)
	};
	function updateCols(next) {
		setTab((prev) => {
			const tracks = prev.tracks.map((tr, i) => {
				if (i !== 0) return tr;
				const nextSections = tr.sections.map((sec, si) => si === sectionIdx ? {
					...sec,
					cols: next
				} : sec);
				return {
					...tr,
					sections: nextSections.length ? nextSections : [{
						name: "Section A",
						cols: next
					}]
				};
			});
			return {
				...prev,
				tracks: tracks.length ? tracks : prev.tracks
			};
		});
	}
	function ensureCols() {
		if (cols.length) return cols;
		const next = Array.from({ length: 8 }, () => ({
			d: 4,
			n: []
		}));
		updateCols(next);
		return next;
	}
	function placeNote(fret) {
		const base = ensureCols();
		const target = Math.min(col, Math.max(0, base.length - 1));
		updateCols(base.map((c, i) => {
			if (i !== target) return c;
			const others = c.n.filter((n) => n.s !== stringIdx);
			const note = {
				s: stringIdx,
				f: fret,
				t: tech.length ? [...tech] : void 0
			};
			return {
				...c,
				n: [...others, note]
			};
		}));
		setCol(target);
	}
	function clearNote() {
		updateCols(cols.map((c, i) => i === col ? {
			...c,
			n: c.n.filter((n) => n.s !== stringIdx)
		} : c));
	}
	function addMeasure() {
		updateCols([...ensureCols(), ...Array.from({ length: 4 }, () => ({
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
	const tuningKey = Object.keys(TUNINGS).find((k) => TUNINGS[k].join() === tab.tuning.join()) ?? "Standard";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Editor"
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
							value: tuningKey,
							onChange: (e) => setTab({
								...tab,
								tuning: TUNINGS[e.target.value] ?? tab.tuning
							}),
							className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm",
							children: Object.keys(TUNINGS).filter((k) => (TUNINGS[k]?.length ?? 0) === 6).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: k,
								children: k
							}, k))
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
					sections.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-3 flex flex-wrap gap-2",
						children: sections.map((sec, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSectionIdx(i);
								setCol(0);
							},
							className: i === sectionIdx ? "h-9 rounded-sm bg-amber px-3 text-xs text-bg" : "h-9 rounded-sm border border-border px-3 text-xs",
							children: sec.name
						}, sec.name + i))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
						tab: viewTab,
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
							tab.tuning[stringIdx] ?? "—",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [TECHS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTech((curr) => curr.includes(t) ? curr.filter((x) => x !== t) : [...curr, t]),
							className: tech.includes(t) ? "h-10 rounded-sm bg-amber px-3 font-mono text-xs text-bg" : "h-10 rounded-sm border border-border px-3 font-mono text-xs",
							children: t
						}, t)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: clearNote,
							className: "h-10 rounded-sm border border-border px-3 text-xs",
							children: "Clear"
						})]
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-4 grid gap-2 sm:grid-cols-2",
						onSubmit: (e) => {
							e.preventDefault();
							const ver = publishVersion(tab, author, `${kind === "edit" ? "Edit: " : "Chart: "}${note}`, license);
							saveUserTab(tab);
							setSaved("Published to Collab.");
							navigate({
								to: "/tab/$slug",
								params: { slug: ver.tab.slug || ver.songKey },
								search: { v: ver.id }
							});
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: author,
								onChange: (e) => setAuthor(e.target.value),
								placeholder: "Your name",
								className: "h-11 rounded-md border border-border bg-surface px-3 text-sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: note,
								onChange: (e) => setNote(e.target.value),
								placeholder: "What changed",
								className: "h-11 rounded-md border border-border bg-surface px-3 text-sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: license,
								onChange: (e) => setLicense(e.target.value),
								className: "h-11 rounded-md border border-border bg-surface px-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "my chart",
										children: "My chart"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "CC BY 4.0",
										children: "CC BY"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "CC BY-SA 4.0",
										children: "CC BY-SA"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "CC0",
										children: "CC0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "public domain",
										children: "Public domain"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: kind,
								onChange: (e) => setKind(e.target.value),
								className: "h-11 rounded-md border border-border bg-surface px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "chart",
									children: "Publish a chart"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "edit",
									children: "Suggest an edit"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "h-11 rounded-md border border-amber px-4 text-sm text-amber sm:col-span-2",
								children: "Publish"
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
