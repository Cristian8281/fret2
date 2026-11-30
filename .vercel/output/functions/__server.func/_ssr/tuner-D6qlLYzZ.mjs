import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Lock } from "../_libs/lucide-react.mjs";
import { M as noteFreq, N as noteFromFreq, O as TUNINGS, j as nearestString } from "./router-BQOlAuXN.mjs";
import { n as AppShell } from "./app-shell-DwYMpyP1.mjs";
import { n as toneBurst, t as TabPlayerEngine } from "./audio-CzIqPU3p.mjs";
import { t as detectPitch } from "./pitch-hzGjxO7-.mjs";
import { n as loadPlan, t as isFaceFree } from "./plan-D0IFHgOK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tuner-D6qlLYzZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TUNER_FACES = [
	{
		id: "dial",
		label: "Dial"
	},
	{
		id: "digital",
		label: "Digital"
	},
	{
		id: "classical",
		label: "Classical"
	},
	{
		id: "strobe",
		label: "Strobe"
	},
	{
		id: "pedal",
		label: "Pedal"
	},
	{
		id: "clip",
		label: "Clip-on"
	},
	{
		id: "vu",
		label: "VU"
	},
	{
		id: "ring",
		label: "Ring"
	},
	{
		id: "lights",
		label: "Lights"
	},
	{
		id: "fork",
		label: "Fork"
	}
];
function toneClass(inTune, cents) {
	if (!Number.isFinite(cents)) return "text-subtle";
	if (inTune) return "text-in-tune";
	return cents < 0 ? "text-flat" : "text-sharp";
}
function TunerMeter({ face, reading, hz, inTune }) {
	const cents = reading?.cents ?? 0;
	const needle = Math.max(-50, Math.min(50, cents));
	const label = reading ? `${reading.name}${reading.octave}` : "—";
	const status = reading ? inTune ? "In tune" : cents < 0 ? "Flat" : "Sharp" : "Play a string";
	if (face === "digital") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-sm border border-border bg-black px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-[11px] uppercase tracking-[0.2em] text-subtle",
				children: "Note"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 font-mono text-6xl leading-none ${toneClass(inTune, cents)}`,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 font-mono text-2xl tabular-nums text-fg",
				children: [reading ? `${cents >= 0 ? "+" : ""}${cents.toFixed(0)}` : "+00", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-2 text-sm text-muted",
					children: "cents"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-mono text-sm text-muted",
				children: hz ? `${hz.toFixed(1)} Hz` : "0.0 Hz"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 flex h-6 overflow-hidden rounded-sm border border-border",
				children: Array.from({ length: 21 }, (_, i) => {
					const v = (i - 10) * 5;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-full flex-1 border-r border-black last:border-r-0",
						style: { background: i === 10 ? inTune ? "var(--ff-in-tune)" : "var(--ff-amber)" : reading !== null && Math.abs(v) <= Math.abs(needle) && Math.sign(v) === Math.sign(needle || 1) ? v < 0 ? "var(--ff-flat)" : "var(--ff-sharp)" : "#161616" }
					}, i);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-3 font-mono text-xs uppercase ${toneClass(inTune, cents)}`,
				children: status
			})
		]
	});
	if (face === "classical") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 280 150",
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M20 130 A120 120 0 0 1 260 130",
						fill: "none",
						stroke: "var(--ff-border)",
						strokeWidth: "10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M20 130 A120 120 0 0 1 260 130",
						fill: "none",
						stroke: "var(--ff-wood)",
						strokeWidth: "2"
					}),
					[
						-40,
						-20,
						0,
						20,
						40
					].map((t) => {
						const a = (t + 50) / 100 * Math.PI;
						const x1 = 140 - Math.cos(a) * 108;
						const y1 = 130 - Math.sin(a) * 108;
						const x2 = 140 - Math.cos(a) * 122;
						const y2 = 130 - Math.sin(a) * 122;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1,
							y1,
							x2,
							y2,
							stroke: "var(--ff-silver)",
							strokeWidth: t === 0 ? 3 : 1.5
						}, t);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: "140",
						y1: "130",
						x2: 140 - Math.cos((needle + 50) / 100 * Math.PI) * 100,
						y2: 130 - Math.sin((needle + 50) / 100 * Math.PI) * 100,
						stroke: inTune ? "var(--ff-in-tune)" : "var(--ff-amber)",
						strokeWidth: "3",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "140",
						cy: "130",
						r: "7",
						fill: "var(--ff-amber)"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-5xl",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 text-sm ${toneClass(inTune, cents)}`,
				children: status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-xs text-muted",
				children: hz ? `${hz.toFixed(1)} Hz` : ""
			})
		]
	});
	if (face === "strobe") {
		const offset = needle / 50 * 24;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-sm border border-border bg-black p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-center text-4xl",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 overflow-hidden rounded-sm border border-border",
					children: Array.from({ length: 5 }, (_, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-6",
						children: Array.from({ length: 16 }, (_, i) => {
							const on = (i + row) % 2 === 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-full flex-1",
								style: {
									background: on ? "var(--ff-amber)" : "#111",
									transform: `translateX(${offset}px)`,
									opacity: inTune ? 1 : .7
								}
							}, i);
						})
					}, row))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `mt-3 text-center font-mono text-xs uppercase ${toneClass(inTune, cents)}`,
					children: inTune ? "Locked" : status
				})
			]
		});
	}
	if (face === "pedal") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xs rounded-md border-2 border-border bg-[#12100c] p-4 shadow-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-sm bg-[#0b1a12] px-3 py-4 text-center font-mono text-[#7CFF9A]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] tracking-[0.25em]",
						children: "CHROMATIC"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-6xl leading-none",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-lg tabular-nums",
						children: reading ? `${cents >= 0 ? ">" : "<"} ${Math.abs(cents).toFixed(0)}` : "--"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex justify-center gap-1",
				children: [
					-20,
					-10,
					0,
					10,
					20
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "size-3 rounded-full",
					style: { background: reading && Math.abs(cents - t) < 8 ? t === 0 ? "var(--ff-in-tune)" : "var(--ff-amber)" : "#2a2a2a" }
				}, t))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 text-center font-mono text-[11px] uppercase text-subtle",
				children: status
			})
		]
	});
	if (face === "clip") {
		const bar = Math.abs(needle);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-sm flex-col items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-10 rounded-t-sm bg-[#2a2a2a]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full rounded-md border border-border bg-[#1a1a1a] p-5 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-5xl text-amber",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 relative h-2 overflow-hidden rounded-full bg-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-0 h-full bg-amber",
							style: {
								left: needle < 0 ? `${50 - bar}%` : "50%",
								width: `${bar}%`
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex justify-between font-mono text-[10px] text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "b" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "#" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `mt-2 text-xs ${toneClass(inTune, cents)}`,
						children: status
					})
				]
			})]
		});
	}
	if (face === "vu") {
		const angle = needle * 1.2;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-md rounded-md border border-border bg-[#c9b896] p-4 text-[#1a1208]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 260 120",
				className: "w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M20 100 A110 110 0 0 1 240 100",
						fill: "none",
						stroke: "#1a1208",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "30",
						y: "108",
						fontSize: "10",
						children: "FLAT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "118",
						y: "28",
						fontSize: "11",
						children: "0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "205",
						y: "108",
						fontSize: "10",
						children: "SHARP"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: "130",
						y1: "100",
						x2: 130 + Math.sin(angle * Math.PI / 180) * 90,
						y2: 100 - Math.cos(angle * Math.PI / 180) * 90,
						stroke: "#8B1A1A",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "130",
						cy: "100",
						r: "5",
						fill: "#1a1208"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center font-display text-3xl",
				children: label
			})]
		});
	}
	if (face === "ring") {
		const dash = 2 * Math.PI * 52;
		const offset = dash - (needle + 50) / 100 * dash;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 140 140",
				className: "size-48",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "70",
						cy: "70",
						r: "52",
						fill: "none",
						stroke: "var(--ff-border)",
						strokeWidth: "10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "70",
						cy: "70",
						r: "52",
						fill: "none",
						stroke: inTune ? "var(--ff-in-tune)" : "var(--ff-amber)",
						strokeWidth: "10",
						strokeDasharray: dash,
						strokeDashoffset: offset,
						strokeLinecap: "round",
						transform: "rotate(-90 70 70)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: "70",
						y: "76",
						textAnchor: "middle",
						fill: "var(--ff-fg)",
						fontSize: "28",
						fontFamily: "IBM Plex Mono, monospace",
						children: label
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `text-sm ${toneClass(inTune, cents)}`,
				children: status
			})]
		});
	}
	if (face === "lights") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-display text-5xl",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-end gap-6",
			children: [
				{
					id: "flat",
					on: !!reading && !inTune && cents < 0,
					color: "var(--ff-flat)",
					name: "b"
				},
				{
					id: "ok",
					on: inTune,
					color: "var(--ff-in-tune)",
					name: "0"
				},
				{
					id: "sharp",
					on: !!reading && !inTune && cents > 0,
					color: "var(--ff-sharp)",
					name: "#"
				}
			].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "size-14 rounded-full border border-border",
					style: {
						background: l.on ? l.color : "#1a1a1a",
						boxShadow: l.on ? `0 0 18px ${l.color}` : "none"
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-subtle",
					children: l.name
				})]
			}, l.id))
		})]
	});
	if (face === "fork") {
		const wobble = reading ? Math.min(12, Math.abs(cents) / 3) : 0;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 160 160",
					className: "h-40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						style: {
							transformOrigin: "80px 130px",
							transform: `rotate(${needle * .15}deg)`
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "74",
								y: "70",
								width: "12",
								height: "70",
								fill: "var(--ff-silver)",
								rx: "2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "48",
								y: "28",
								width: "10",
								height: "55",
								fill: "var(--ff-silver)",
								rx: "2",
								transform: `translate(${-wobble} 0)`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "102",
								y: "28",
								width: "10",
								height: "55",
								fill: "var(--ff-silver)",
								rx: "2",
								transform: `translate(${wobble} 0)`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M48 80 H112 V92 H48 Z",
								fill: "var(--ff-silver)"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-4xl",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `text-sm ${toneClass(inTune, cents)}`,
					children: status
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-md flex-col items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-5xl leading-none",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 text-sm ${toneClass(inTune, cents)}`,
				children: status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-3 h-36 w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-8 bottom-3 h-px bg-border" }),
					[
						-40,
						-20,
						0,
						20,
						40
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-3 w-px bg-silver",
						style: {
							left: `${50 + t}%`,
							height: t === 0 ? 18 : 10
						}
					}, t)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-3 left-1/2 h-32 w-0.5 origin-bottom bg-amber transition-transform duration-150",
						style: { transform: `translateX(-50%) rotate(${needle * 1.15}deg)` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-3 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-amber" })
				]
			})
		]
	});
}
function TunerPage() {
	const navigate = useNavigate();
	const [live, setLive] = (0, import_react.useState)(false);
	const [err, setErr] = (0, import_react.useState)("");
	const [hz, setHz] = (0, import_react.useState)(null);
	const [tuningName, setTuningName] = (0, import_react.useState)("Standard");
	const [chromatic, setChromatic] = (0, import_react.useState)(false);
	const [face, setFace] = (0, import_react.useState)("dial");
	const [plan, setPlan] = (0, import_react.useState)("free");
	const [metroOn, setMetroOn] = (0, import_react.useState)(false);
	const [bpm, setBpm] = (0, import_react.useState)(100);
	const [beat, setBeat] = (0, import_react.useState)(0);
	const raf = (0, import_react.useRef)(0);
	const streamRef = (0, import_react.useRef)(null);
	const metro = (0, import_react.useRef)(new TabPlayerEngine());
	const metroTimer = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setPlan(loadPlan());
	}, []);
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
	const strings = TUNINGS[tuningName] ?? TUNINGS.Standard;
	const reading = hz ? chromatic ? noteFromFreq(hz) : nearestString(hz, strings) : null;
	const inTune = reading !== null && Math.abs(reading.cents) < 8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl",
				children: "Tuner"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: TUNER_FACES.map((f) => {
					const locked = plan !== "premium" && !isFaceFree(f.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							if (locked) {
								navigate({ to: "/upgrade" });
								return;
							}
							setFace(f.id);
						},
						className: face === f.id ? "inline-flex items-center gap-1 rounded-sm bg-amber px-3 py-2 text-sm text-bg" : "inline-flex items-center gap-1 rounded-sm border border-border px-3 py-2 text-sm text-muted",
						children: [f.label, locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-3" }) : null]
					}, f.id);
				})
			}),
			plan !== "premium" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Dial, Digital, Classical. The rest sit on",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/upgrade",
						className: "text-amber",
						children: "Booth"
					}),
					"."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 wood-panel rounded-xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TunerMeter, {
						face,
						reading,
						hz,
						inTune
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap justify-center gap-2",
						children: !live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void start(),
							className: "h-12 rounded-md bg-amber px-6 font-display text-lg uppercase text-bg",
							children: "Start"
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
					}), "Chromatic"]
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
					className: "font-display text-2xl",
					children: "Metronome"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMetroOn((v) => !v),
							className: "h-11 rounded-md bg-amber px-4 font-display text-bg",
							children: metroOn ? "Stop" : "Start"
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
