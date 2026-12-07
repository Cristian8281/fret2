import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./app-shell-QJVoeQ2Z.mjs";
import { n as playbackKnobLabel } from "./playback-knobs-BoEh2kk-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tone-DKH0gfLT.js
var import_jsx_runtime = require_jsx_runtime();
function knob(id, value, ownLabel) {
	return {
		id,
		value,
		label: playbackKnobLabel(id) ?? ownLabel ?? id
	};
}
var TONE_PATCHES = [
	{
		id: "edge-crunch",
		name: "Edge crunch",
		use: "Verse rhythm, Plexi-style",
		amp: "JCM / plexi",
		chain: [
			"Tuner",
			"Overdrive",
			"Amp",
			"Delay",
			"Room"
		],
		knobs: [
			knob("gain", 4),
			knob("bass", 5),
			knob("mid", 6),
			knob("treble", 6),
			knob("drive", 3, "OD"),
			knob("delay", 2),
			knob("reverb", 3)
		]
	},
	{
		id: "tight-high-gain",
		name: "Tight high gain",
		use: "Palm mutes, modern metal",
		amp: "5150 / dual rec",
		chain: [
			"Noise gate",
			"OD into amp",
			"Amp",
			"Cab IR"
		],
		knobs: [
			knob("gain", 8),
			knob("bass", 4),
			knob("mid", 3),
			knob("treble", 7),
			knob("drive", 6, "OD"),
			knob("delay", 1),
			knob("reverb", 2)
		]
	},
	{
		id: "edge-of-breakup",
		name: "Edge of breakup",
		use: "Blues, dynamic picking",
		amp: "Deluxe / AC30",
		chain: [
			"Compressor",
			"Light OD",
			"Amp",
			"Spring"
		],
		knobs: [
			knob("gain", 3),
			knob("bass", 5),
			knob("mid", 5),
			knob("treble", 5),
			knob("drive", 2, "OD"),
			knob("delay", 2),
			knob("reverb", 4)
		]
	},
	{
		id: "fuzz-face",
		name: "Fuzz stack",
		use: "Leads that bloom",
		amp: "Clean platform",
		chain: [
			"Fuzz",
			"EQ",
			"Amp",
			"Tape delay"
		],
		knobs: [
			knob("gain", 7),
			knob("bass", 6),
			knob("mid", 4),
			knob("treble", 4),
			knob("drive", 6, "Level"),
			knob("delay", 4),
			knob("reverb", 3)
		]
	},
	{
		id: "ambient-wash",
		name: "Ambient wash",
		use: "Pads, volume swells",
		amp: "Clean + headroom",
		chain: [
			"Compressor",
			"Amp",
			"Shimmer",
			"Long delay"
		],
		knobs: [
			knob("gain", 2),
			knob("bass", 6),
			knob("mid", 4),
			knob("treble", 6),
			knob("drive", 5, "Comp"),
			knob("delay", 8),
			knob("reverb", 8)
		]
	},
	{
		id: "funk-clean",
		name: "Funk clean",
		use: "Chicken pickin', 16ths",
		amp: "Twin / JC-120",
		chain: [
			"Comp",
			"Wah optional",
			"Amp",
			"Light chorus"
		],
		knobs: [
			knob("gain", 2),
			knob("bass", 4),
			knob("mid", 6),
			knob("treble", 7),
			knob("drive", 5, "Comp"),
			knob("delay", 1),
			knob("reverb", 2)
		]
	}
];
function Knob({ label, value }) {
	const deg = -120 + value / 10 * 240;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-16 flex-col items-center gap-1",
		title: label,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative size-12 rounded-full border border-border bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-1/2 top-1.5 h-3 w-px origin-bottom bg-fg",
					style: { transform: `translateX(-50%) rotate(${deg}deg)` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] text-subtle",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap text-[10px] text-muted",
				children: label
			})
		]
	});
}
function PatchCard({ patch }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "ff-card rounded-sm border border-border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl uppercase",
				children: patch.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: patch.use
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xs text-subtle",
				children: patch.amp
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-subtle",
				children: patch.chain.join(" → ")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: patch.knobs.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knob, {
					label: k.label,
					value: k.value
				}, k.id))
			})
		]
	});
}
function TonePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl uppercase",
			children: "Tone"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-4 lg:grid-cols-2",
			children: TONE_PATCHES.map((patch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PatchCard, { patch }, patch.id))
		})]
	}) });
}
//#endregion
export { TonePage as component };
