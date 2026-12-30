import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as saveUserTab } from "./gate-session-marker-CVebZ27w.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { _ as TUNINGS, c as transcribeChannel, d as Route$11 } from "./router-fv1PzkZN.mjs";
import { t as TabStaff } from "./tab-staff-BeBUO_Tl.mjs";
import { t as blankTab } from "./blank-L1PM54QH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/transcribe-Bf-yk00L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TranscribePage() {
	const { q } = Route$11.useSearch();
	const navigate = useNavigate();
	const [tuningName, setTuningName] = (0, import_react.useState)("Standard");
	const [tab, setTab] = (0, import_react.useState)(() => blankTab({
		title: q || "Recording study",
		artist: "My take",
		source: "user",
		accuracy: "needs-review",
		accuracyNote: "Transcribed from a recording. Needs review.",
		ownership: "Transcribed by me from audio I have the right to use"
	}));
	const [status, setStatus] = (0, import_react.useState)("");
	const [err, setErr] = (0, import_react.useState)("");
	const cols = (0, import_react.useMemo)(() => tab.tracks.flatMap((track) => track.sections.flatMap((section) => section.cols)), [tab]);
	async function onFile(file, addTrack) {
		setErr("");
		setStatus("Reading the file…");
		try {
			const ctx = new AudioContext();
			const buf = await ctx.decodeAudioData(await file.arrayBuffer());
			const max = Math.floor(buf.sampleRate * 8 * 60);
			const ch = buf.getChannelData(0).slice(0, max);
			const tuning = TUNINGS[tuningName] ?? TUNINGS.Standard;
			const drafted = transcribeChannel(ch, buf.sampleRate, {
				title: q || file.name.replace(/\.[^.]+$/, ""),
				artist: "My take",
				seconds: ch.length / buf.sampleRate,
				tuning
			});
			const detected = drafted.tracks[0];
			detected.tuning = tuning;
			detected.name = addTrack ? `Pass ${tab.tracks.length + 1}` : "Pass 1";
			detected.accuracy = "needs-review";
			detected.accuracyNote = "Detected from your recording. Needs review.";
			const next = addTrack ? {
				...tab,
				tracks: [...tab.tracks, {
					...detected,
					id: `pass-${tab.tracks.length + 1}`
				}]
			} : {
				...drafted,
				tuning,
				source: "user",
				accuracy: "needs-review",
				accuracyNote: "Transcribed from your recording. Needs review.",
				ownership: "Transcribed by me from audio I have the right to use",
				tracks: [{
					...detected,
					id: "pass-1",
					tuning
				}]
			};
			setTab(next);
			setStatus(ch.length < buf.getChannelData(0).length ? "First 8 minutes only. Marked Needs review. Add another pass for a second guitar." : "Draft from your recording, including guessed chords when the sound stacked. Needs review.");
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
				children: "Upload a recording you have the right to use. fret² reads the whole file in the browser, up to 8 minutes, in the tuning you pick. Chords are guessed when several notes sound at once. The result is marked Needs review. YouTube audio is not downloaded."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block text-sm",
				children: ["Tuning", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: tuningName,
					onChange: (e) => setTuningName(e.target.value),
					className: "mt-1 h-11 rounded-sm border border-border bg-bg px-3",
					children: Object.keys(TUNINGS).map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: name }, name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "audio/*",
				className: "mt-4 block text-sm",
				onChange: (e) => {
					const file = e.target.files?.[0];
					if (file) onFile(file, false);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm text-muted",
				children: ["Add another guitar pass", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "file",
					accept: "audio/*",
					className: "mt-1 block text-sm text-fg",
					onChange: (e) => {
						const file = e.target.files?.[0];
						if (file) onFile(file, true);
					}
				})]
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
