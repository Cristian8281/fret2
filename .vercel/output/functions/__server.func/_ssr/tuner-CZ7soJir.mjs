import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
import { a as noteFreq, n as TUNINGS, o as noteFromFreq } from "./music-CiyABXCA.mjs";
import { n as toneBurst, t as TabPlayerEngine } from "./audio-68d08BCi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tuner-CZ7soJir.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function detectPitch(buf, sampleRate) {
	const SIZE = buf.length;
	let rms = 0;
	for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
	rms = Math.sqrt(rms / SIZE);
	if (rms < .01) return null;
	const minLag = Math.floor(sampleRate / 1e3);
	const maxLag = Math.floor(sampleRate / 60);
	const yin = new Float32Array(maxLag);
	for (let tau = minLag; tau < maxLag; tau++) {
		let sum = 0;
		for (let i = 0; i < SIZE - tau; i++) {
			const d = buf[i] - buf[i + tau];
			sum += d * d;
		}
		yin[tau] = sum;
	}
	let running = 0;
	let bestTau = -1;
	let best = 1;
	for (let tau = minLag + 1; tau < maxLag; tau++) {
		running += yin[tau];
		const cmnd = yin[tau] * tau / (running || 1);
		if (cmnd < .15 && cmnd < best) {
			best = cmnd;
			bestTau = tau;
		}
	}
	if (bestTau < 0) return null;
	const x0 = yin[bestTau - 1] ?? yin[bestTau];
	const x1 = yin[bestTau];
	const x2 = yin[bestTau + 1] ?? yin[bestTau];
	const denom = 2 * x1 - x2 - x0;
	const shift = denom ? (x2 - x0) / denom * .5 : 0;
	return sampleRate / (bestTau + shift);
}
function TunerPage() {
	const [live, setLive] = (0, import_react.useState)(false);
	const [err, setErr] = (0, import_react.useState)("");
	const [hz, setHz] = (0, import_react.useState)(null);
	const [tuningName, setTuningName] = (0, import_react.useState)("Standard");
	const [chromatic, setChromatic] = (0, import_react.useState)(false);
	const [metroOn, setMetroOn] = (0, import_react.useState)(false);
	const [bpm, setBpm] = (0, import_react.useState)(100);
	const [beat, setBeat] = (0, import_react.useState)(0);
	const raf = (0, import_react.useRef)(0);
	const streamRef = (0, import_react.useRef)(null);
	const metro = (0, import_react.useRef)(new TabPlayerEngine());
	const metroTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			cancelAnimationFrame(raf.current);
			streamRef.current?.getTracks().forEach((t) => t.stop());
			if (metroTimer.current) window.clearInterval(metroTimer.current);
			metro.current.stop();
		};
	}, []);
	async function start() {
		setErr("");
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: {
				echoCancellation: false,
				noiseSuppression: false
			} });
			streamRef.current = stream;
			const ctx = new AudioContext();
			const src = ctx.createMediaStreamSource(stream);
			const analyser = ctx.createAnalyser();
			analyser.fftSize = 2048;
			src.connect(analyser);
			const buf = new Float32Array(analyser.fftSize);
			setLive(true);
			const loop = () => {
				analyser.getFloatTimeDomainData(buf);
				const pitch = detectPitch(buf, ctx.sampleRate);
				setHz(pitch);
				raf.current = requestAnimationFrame(loop);
			};
			loop();
		} catch {
			setErr("Microphone permission is required for the tuner.");
		}
	}
	function stop() {
		cancelAnimationFrame(raf.current);
		streamRef.current?.getTracks().forEach((t) => t.stop());
		streamRef.current = null;
		setLive(false);
		setHz(null);
	}
	(0, import_react.useEffect)(() => {
		if (!metroOn) {
			if (metroTimer.current) window.clearInterval(metroTimer.current);
			metroTimer.current = null;
			return;
		}
		metro.current.resume();
		const tick = () => {
			setBeat((b) => {
				const next = (b + 1) % 4;
				metro.current.click(next === 0);
				return next;
			});
		};
		tick();
		metroTimer.current = window.setInterval(tick, 60 / bpm * 1e3);
		return () => {
			if (metroTimer.current) window.clearInterval(metroTimer.current);
		};
	}, [metroOn, bpm]);
	const reading = hz ? noteFromFreq(hz) : null;
	const strings = TUNINGS[tuningName] ?? TUNINGS.Standard;
	const needle = Math.max(-50, Math.min(50, reading?.cents ?? 0));
	const inTune = reading !== null && Math.abs(reading.cents) < 8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-[0.24em] text-amber",
				children: "TUNE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-5xl tracking-[0.05em]",
				children: "Headstock"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "Mic-based pitch. No cable. Matches the room, not a plugin."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 wood-panel rounded-xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto h-40 max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-px bg-border" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-0 left-1/2 h-32 w-0.5 origin-bottom bg-amber transition-transform duration-150",
								style: { transform: `translateX(-50%) rotate(${needle * 1.1}deg)` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-amber amp-glow" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-6xl tabular-nums tracking-[0.08em]",
								children: reading ? `${reading.name}${reading.octave}` : "--"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-mono text-sm text-muted",
								children: hz ? `${hz.toFixed(1)} Hz · ${reading.cents >= 0 ? "+" : ""}${reading.cents.toFixed(0)} cents` : "Waiting for a string"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mt-3 text-sm ${inTune ? "text-in-tune" : "text-subtle"}`,
								children: reading ? inTune ? "In tune" : reading.cents < 0 ? "Flat" : "Sharp" : ""
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap justify-center gap-2",
						children: !live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void start(),
							className: "h-12 rounded-md bg-amber px-6 font-display tracking-[0.14em] text-bg",
							children: "START TUNER"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: stop,
							className: "h-12 rounded-md border border-border px-6 text-sm",
							children: "Stop"
						})
					}),
					err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-sm text-crimson",
						children: err
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-subtle",
					children: ["Tuning", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: tuningName,
						onChange: (e) => setTuningName(e.target.value),
						className: "mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm",
						children: Object.keys(TUNINGS).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: k }, k))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-end gap-2 text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: chromatic,
						onChange: (e) => setChromatic(e.target.checked)
					}), "Chromatic mode"]
				})]
			}),
			!chromatic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6",
				children: strings.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void toneBurst(noteFreq(note)),
					className: "h-14 rounded-md border border-border bg-surface font-mono text-sm",
					children: note
				}, note))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 rounded-xl border border-border bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl tracking-[0.06em]",
					children: "Metronome"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMetroOn((v) => !v),
							className: "h-11 rounded-md bg-amber px-4 font-display tracking-[0.12em] text-bg",
							children: metroOn ? "STOP" : "START"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs text-muted",
							children: [
								"BPM",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 40,
									max: 200,
									value: bpm,
									onChange: (e) => setBpm(Number(e.target.value))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-fg",
									children: bpm
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2",
							children: [
								0,
								1,
								2,
								3
							].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-3 rounded-full ${metroOn && beat === i ? "bg-amber" : "bg-fret"}` }, i))
						})
					]
				})]
			})
		]
	}) });
}
//#endregion
export { TunerPage as component };
