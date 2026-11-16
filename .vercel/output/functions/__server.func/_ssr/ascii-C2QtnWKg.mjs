import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ascii-C2QtnWKg.js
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
function TabStaff({ tab, trackIndex = 0, activeCol = -1, onColClick, compact = false }) {
	const track = tab.tracks[trackIndex];
	const strings = tab.tuning.length;
	const colW = compact ? 22 : 28;
	const rowH = compact ? 18 : 22;
	const left = 36;
	const top = 28;
	const cols = (0, import_react.useMemo)(() => track?.sections.flatMap((s) => s.cols) ?? [], [track]);
	const width = left + cols.length * colW + 24;
	const height = top + strings * rowH + 20;
	if (!track) return null;
	let cursor = 0;
	const sectionMarks = [];
	for (const section of track.sections) {
		sectionMarks.push({
			name: section.name,
			x: left + cursor * colW
		});
		cursor += section.cols.length;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto rounded-lg border border-border bg-bg-elevated fret-grid",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width,
			height,
			viewBox: `0 0 ${width} ${height}`,
			role: "img",
			"aria-label": `${tab.title} tablature`,
			className: "block min-w-full",
			children: [
				Array.from({ length: strings }, (_, i) => {
					const y = top + i * rowH;
					const label = tab.tuning[strings - 1 - i].replace(/\d+$/, "");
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
				sectionMarks.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: m.x,
					y: 14,
					fill: "currentColor",
					className: "fill-amber",
					fontSize: "10",
					fontFamily: "Oswald, sans-serif",
					letterSpacing: "1.4",
					children: m.name.toUpperCase()
				}, m.name + m.x)),
				cols.map((col, ci) => {
					const x = left + ci * colW;
					const active = ci === activeCol;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						onClick: () => onColClick?.(ci),
						className: onColClick ? "cursor-pointer" : void 0,
						children: [active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: x - 4,
							y: 18,
							width: colW,
							height: strings * rowH + 16,
							fill: "var(--ff-amber)",
							opacity: "0.12",
							rx: "4"
						}) : null, col.n.map((n) => {
							const row = strings - 1 - n.s;
							const y = top + row * rowH;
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
							})] }, `${ci}-${n.s}`);
						})]
					}, ci);
				})
			]
		})
	});
}
function mark(tech) {
	if (!tech?.length) return "";
	if (tech.includes("h")) return "h";
	if (tech.includes("p")) return "p";
	if (tech.includes("b")) return "b";
	if (tech.includes("r")) return "r";
	if (tech.includes("su")) return "/";
	if (tech.includes("sd")) return "\\";
	if (tech.includes("vib")) return "~";
	if (tech.includes("t")) return "t";
	if (tech.includes("nh")) return "<>";
	return "";
}
function tabToAscii(tab, trackIndex = 0) {
	const track = tab.tracks[trackIndex];
	if (!track) return "";
	const stringCount = tab.tuning.length;
	const lines = [];
	lines.push(`${tab.title} — ${tab.artist}`);
	lines.push(`Tuning: ${tab.tuning.join(" ")}   Capo: ${tab.capo || "none"}   Key: ${tab.key}   ${tab.bpm} BPM`);
	lines.push("");
	for (const section of track.sections) {
		lines.push(`[${section.name}]`);
		const rows = Array.from({ length: stringCount }, (_, i) => {
			return `${tab.tuning[stringCount - 1 - i].replace(/\d+$/, "")}|`;
		});
		const pmRow = ["  "];
		for (const col of section.cols) {
			const width = Math.max(3, ...col.n.map((n) => String(n.t?.includes("x") ? "x" : n.f).length + mark(n.t).length + 1));
			const cells = Array.from({ length: stringCount }, () => "-".repeat(width));
			for (const n of col.n) {
				const idx = stringCount - 1 - n.s;
				cells[idx] = (n.t?.includes("x") ? "x" : `${n.f}${mark(n.t)}`).padEnd(width, "-");
			}
			for (let i = 0; i < stringCount; i++) rows[i] += cells[i];
			pmRow.push(col.n.some((n) => n.t?.includes("pm")) ? "PM".padEnd(width, "-") : " ".repeat(width));
		}
		if (pmRow.some((c) => c.includes("P"))) lines.push(pmRow.join(""));
		lines.push(...rows);
		lines.push("");
	}
	return lines.join("\n");
}
//#endregion
export { tabToAscii as n, TabStaff as t };
