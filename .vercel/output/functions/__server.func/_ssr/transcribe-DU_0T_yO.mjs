import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as noteFreq, O as TUNINGS, d as Route$9, x as saveUserTab } from "./router-BQOlAuXN.mjs";
import { n as AppShell } from "./app-shell-DwYMpyP1.mjs";
import { t as TabStaff } from "./tab-staff-DiHt57_O.mjs";
import { t as blankTab } from "./blank-4JdtTWEg.mjs";
import { t as detectPitch } from "./pitch-hzGjxO7-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/transcribe-DU_0T_yO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function mapToFret(freq, tuning) {
	let best = {
		s: 0,
		f: 0,
		err: Infinity
	};
	tuning.forEach((open, s) => {
		const base = noteFreq(open);
		for (let f = 0; f <= 15; f++) {
			const hz = base * Math.pow(2, f / 12);
			const err = Math.abs(Math.log2(freq / hz));
			if (err < best.err) best = {
				s,
				f,
				err
			};
		}
	});
	return {
		s: best.s,
		f: best.f
	};
}
function TranscribePage() {
	const { q } = Route$9.useSearch();
	const navigate = useNavigate();
	const [tab, setTab] = (0, import_react.useState)(() => blankTab({
		title: q || "Recording study",
		artist: "My take",
		source: "user"
	}));
	const [status, setStatus] = (0, import_react.useState)("");
	const [err, setErr] = (0, import_react.useState)("");
	const cols = (0, import_react.useMemo)(() => tab.tracks[0]?.sections[0]?.cols ?? [], [tab]);
	async function onFile(file) {
		setErr("");
		setStatus("Reading the file…");
		try {
			const ctx = new AudioContext();
			const ch = (await ctx.decodeAudioData(await file.arrayBuffer())).getChannelData(0);
			const step = Math.floor(ctx.sampleRate * .12);
			const win = Math.floor(ctx.sampleRate * .08);
			const notes = [];
			for (let i = 0; i + win < ch.length; i += step) {
				const slice = ch.slice(i, i + win);
				const pitch = detectPitch(slice, ctx.sampleRate);
				if (!pitch) {
					if (notes.length && notes[notes.length - 1].n.length) notes.push({
						d: 2,
						n: []
					});
					continue;
				}
				const { s, f } = mapToFret(pitch, TUNINGS.Standard);
				const last = notes[notes.length - 1];
				if (last?.n[0] && last.n[0].s === s && last.n[0].f === f) last.d += 1;
				else notes.push({
					d: 2,
					n: [{
						s,
						f
					}]
				});
			}
			const next = blankTab({
				title: q || file.name.replace(/\.[^.]+$/, ""),
				artist: "My take",
				source: "user",
				tracks: [{
					id: "gtr",
					name: "Guitar",
					instrument: "guitar6",
					sections: [{
						name: "Detected (one note at a time)",
						cols: notes.slice(0, 64)
					}]
				}]
			});
			setTab(next);
			setStatus("Guess from pitch. Chords collapse to one note. Correct it in the workshop.");
			ctx.close();
		} catch {
			setErr("Could not read that audio file.");
			setStatus("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Transcribe"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-sm text-muted",
				children: "Upload a recording you have the right to use. Pitch is read in the browser and mapped to a fret. This is a study take, not the record. One note at a time. Chords will collapse. YouTube audio is not downloaded."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "audio/*",
				className: "mt-6 block text-sm",
				onChange: (e) => {
					const file = e.target.files?.[0];
					if (file) onFile(file);
				}
			}),
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: status
			}) : null,
			err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-crimson",
				children: err
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, { tab })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 rounded-md bg-amber px-4 text-sm text-bg",
					onClick: () => {
						saveUserTab(tab);
						navigate({
							to: "/workshop",
							search: { id: tab.id }
						});
					},
					children: "Correct in workshop"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/workshop",
					className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
					children: "Workshop"
				})]
			}),
			cols.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-subtle",
				children: [cols.length, " columns detected."]
			}) : null
		]
	}) });
}
//#endregion
export { TranscribePage as component };
