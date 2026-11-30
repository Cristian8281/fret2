import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as soundingFret, L as noteFromFreq, P as fretFreq } from "./router-CsBZZTl_.mjs";
import { r as trackTuning, t as trackCapo } from "./tracks-Do3kziB2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab-staff-DcDivvSl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function noteLabel(n) {
	if (n.t?.includes("x")) return "x";
	if (n.t?.includes("nh")) return `<${n.f}>`;
	if (n.t?.includes("ghost")) return `(${n.f})`;
	let s = String(n.f);
	if (n.t?.includes("h")) s += "h";
	if (n.t?.includes("p")) s += "p";
	if (n.t?.includes("b")) s += n.bTo !== void 0 ? `b${n.bTo}` : "b";
	if (n.t?.includes("r")) s += "r";
	if (n.t?.includes("su")) s += "/";
	if (n.t?.includes("sd")) s += "\\";
	if (n.t?.includes("vib")) s += "~";
	if (n.t?.includes("t")) s += "t";
	return s;
}
function TabStaff({ tab, trackIndex = 0, activeCol = -1, onColClick, compact = false, sectionIndex = null, notation = false }) {
	const track = tab.tracks[trackIndex];
	const tuning = track ? trackTuning(tab, track) : tab.tuning;
	const strings = tuning.length;
	const scroller = (0, import_react.useRef)(null);
	const colW = compact ? 22 : 26;
	const rowH = compact ? 18 : 22;
	const left = 36;
	const top = notation ? 40 : 22;
	const perLine = compact ? 16 : 20;
	const cols = (0, import_react.useMemo)(() => {
		if (!track) return [];
		if (sectionIndex != null) return track.sections[sectionIndex]?.cols ?? [];
		return track.sections.flatMap((s) => s.cols);
	}, [track, sectionIndex]);
	const lines = (0, import_react.useMemo)(() => {
		const out = [];
		for (let i = 0; i < cols.length; i += perLine) out.push(cols.slice(i, i + perLine));
		return out.length ? out : [[]];
	}, [cols, perLine]);
	const lineWindow = 14;
	const activeLine = activeCol >= 0 ? Math.floor(activeCol / perLine) : 0;
	const windowStart = lines.length > lineWindow ? Math.max(0, Math.min(activeLine - 2, lines.length - lineWindow)) : 0;
	const shown = lines.map((line, i) => ({
		line,
		i
	})).filter(({ i }) => lines.length <= lineWindow || i >= windowStart && i < windowStart + lineWindow);
	(0, import_react.useEffect)(() => {
		(scroller.current?.querySelector("[data-active-line='true']"))?.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}, [activeCol, windowStart]);
	if (!track) return null;
	const capo = trackCapo(tab, track);
	function pitchName(note) {
		const freq = fretFreq(tuning, note.s, soundingFret(note.f, capo));
		return noteFromFreq(freq).name;
	}
	const lineH = top + strings * rowH + 26;
	const width = left + perLine * colW + 24;
	const height = Math.max(shown.length, 1) * lineH;
	let cursor = 0;
	const sectionAt = /* @__PURE__ */ new Map();
	if (sectionIndex != null) sectionAt.set(0, track.sections[sectionIndex]?.name ?? "");
	else for (const section of track.sections) {
		sectionAt.set(cursor, section.name);
		cursor += section.cols.length;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: scroller,
		className: "max-h-[70vh] overflow-auto rounded-lg border border-border bg-bg-elevated print:max-h-none print:overflow-visible",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			width,
			viewBox: `0 0 ${width} ${height}`,
			role: "img",
			"aria-label": `${tab.title} tablature`,
			className: "block h-auto max-w-full",
			children: shown.map(({ line: lineCols, i: li }, drawn) => {
				const yOff = drawn * lineH;
				const base = li * perLine;
				const lineActive = activeCol >= base && activeCol < base + lineCols.length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					"data-active-line": lineActive ? "true" : void 0,
					children: [
						sectionAt.get(base) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: left,
							y: yOff + 12,
							fill: "currentColor",
							className: "fill-amber",
							fontSize: "10",
							fontFamily: "IBM Plex Sans, sans-serif",
							children: sectionAt.get(base)
						}) : null,
						Array.from({ length: strings }, (_, i) => {
							const y = yOff + top + i * rowH;
							const label = tuning[strings - 1 - i].replace(/\d+$/, "");
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: 8,
								y: y + 4,
								fill: "currentColor",
								className: "fill-muted",
								fontSize: "11",
								fontFamily: "IBM Plex Mono, monospace",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: left,
								y1: y,
								x2: width - 12,
								y2: y,
								stroke: "currentColor",
								strokeOpacity: "0.22"
							})] }, i);
						}),
						lineCols.map((col, ci) => {
							const global = base + ci;
							const x = left + ci * colW;
							const active = global === activeCol;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								onClick: () => onColClick?.(global),
								className: onColClick ? "cursor-pointer" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: x - 4,
										y: yOff + top - 10,
										width: colW,
										height: strings * rowH + 16,
										fill: active ? "var(--ff-amber)" : "transparent",
										opacity: active ? .12 : 1,
										rx: "4"
									}),
									notation && col.n.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: x + 2,
										y: yOff + 16,
										fontSize: "10",
										fontFamily: "IBM Plex Sans, sans-serif",
										fill: "var(--ff-amber)",
										children: [...new Set(col.n.map(pitchName))].join(" ")
									}) : null,
									col.n.map((n) => {
										const row = strings - 1 - n.s;
										const y = yOff + top + row * rowH;
										const label = noteLabel(n);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: x - 2,
											y: y - 8,
											width: Math.max(18, label.length * 7),
											height: 16,
											fill: "var(--ff-bg-elevated)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
											x: x + 2,
											y: y + 4,
											fontSize: "13",
											fontWeight: "600",
											fontFamily: "IBM Plex Mono, monospace",
											fill: active ? "var(--ff-amber)" : "var(--ff-fg)",
											children: label
										})] }, `${global}-${n.s}`);
									})
								]
							}, global);
						})
					]
				}, li);
			})
		})
	});
}
//#endregion
export { TabStaff as t };
