import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as saveUserTab, D as CHECKED, c as findTab, d as getBySlug, l as findUserSong, v as loadFavorites, w as toggleFavorite, x as pushRecent } from "./gate-session-marker-CVebZ27w.mjs";
import { Dt as array, Ft as object, Mt as literal, Ot as boolean, Pt as number, Rt as record, Tt as _enum, Vt as url, zt as string } from "../_libs/@better-auth/core+[...].mjs";
import { _ as Headphones, a as Timer, b as Download, c as Settings, d as Play, f as Pencil, l as Repeat, n as VolumeX, o as StickyNote, p as Pause, r as Volume2, s as Star, u as Printer, x as ChevronDown, y as Gauge } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { a as voteVersion, i as versionsFor, t as getVersion } from "./community-B0KYyNc_.mjs";
import { g as TECH_LEGEND, h as withPreviewPrefix, m as StageSpinner, r as Route$1, v as formatTuning } from "./router-fv1PzkZN.mjs";
import { n as useAccount } from "./need-account-P8GBVylT.mjs";
import { i as trackTuning, n as trackCapo, r as trackTone, t as displayTrackName } from "./tracks-Cbbxyf3W.mjs";
import { t as TabStaff } from "./tab-staff-BeBUO_Tl.mjs";
import { t as TabPlayerEngine } from "./audio-DrhFuUNk.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
import { t as PLAYBACK_KNOBS } from "./playback-knobs-BoEh2kk-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-Ci_CTHue.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Visible names on the player tone tile. Full words, no abbreviations. */
var TONE_CHOICES = [
	{
		id: "original",
		label: "Original"
	},
	{
		id: "acoustic",
		label: "Acoustic"
	},
	{
		id: "clean",
		label: "Clean"
	},
	{
		id: "distorted",
		label: "Distorted"
	}
];
var VIEWS = [{
	id: "tab",
	label: "Tab"
}, {
	id: "staff",
	label: "Tab + staff"
}];
var SPEEDS = [
	75,
	100,
	125,
	150
];
function PlayerRow({ song, trackIndex, view, onView, fav, onFav, onEdit, playing, onPlay, speed, tempo, onSpeed, loop, onLoop, tone, hasResearch, onTone, muted, solo, onMuteTrack, onSoloTrack, onSelectTrack, countIn, onCountIn, countBeat, countBeats, metronome, onMetronome, onExport, onPrint, legend, onLegend, sectionIndex, onSection, clicks, onAddNote }) {
	const [drawer, setDrawer] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const track = song.tracks[trackIndex];
	const trackMuted = muted.includes(trackIndex);
	const trackSolo = solo === trackIndex;
	const sections = track?.sections ?? [];
	(0, import_react.useEffect)(() => {
		const fret = globalThis;
		fret.__fretControls = {
			playing,
			tone,
			speed,
			loop,
			muted: trackMuted,
			solo: trackSolo,
			countIn,
			metronome,
			clicks,
			view
		};
	}, [
		playing,
		tone,
		speed,
		loop,
		trackMuted,
		trackSolo,
		countIn,
		metronome,
		clicks,
		view
	]);
	function toggleDrawer(next) {
		setDrawer((curr) => curr === next ? null : next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ff-no-print",
		"data-testid": "player-row",
		"data-playing": playing ? "true" : "false",
		"data-tone": tone,
		"data-speed": String(speed),
		"data-tempo": String(tempo),
		"data-loop": loop ? "true" : "false",
		"data-muted": trackMuted ? "true" : "false",
		"data-solo": trackSolo ? "true" : "false",
		"data-count-in": countIn ? "true" : "false",
		"data-metronome": metronome ? "true" : "false",
		"data-clicks": String(clicks),
		"data-view": view,
		"data-part": track ? displayTrackName(track.name) : "",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": fav ? "Remove favorite" : "Favorite",
						"aria-pressed": fav,
						onClick: onFav,
						className: "inline-flex size-11 items-center justify-center rounded-full border border-border text-fg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
							className: "size-4",
							fill: fav ? "var(--ff-amber)" : "none"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "relative min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "View"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "View",
								value: view,
								onChange: (e) => onView(e.target.value),
								className: "h-11 w-full appearance-none rounded-full border border-border bg-bg-elevated px-4 pr-10 text-sm text-fg",
								children: VIEWS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: item.id,
									children: [item.label, track ? ` · ${displayTrackName(track.name)}` : ""]
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Edit chart",
						onClick: onEdit,
						className: "inline-flex size-11 items-center justify-center rounded-full border border-border text-fg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex max-w-full items-end gap-2 overflow-x-auto pb-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { children: "Play" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": playing ? "Pause" : "Play",
								onClick: onPlay,
								className: "inline-flex size-16 items-center justify-center rounded-xl bg-amber text-bg",
								children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-7" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { children: "Tone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "group",
								"aria-label": "Tone",
								className: "grid min-h-16 grid-cols-2 rounded-lg border border-border",
								children: TONE_CHOICES.filter((item) => hasResearch || item.id !== "original").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": item.label,
									"aria-pressed": tone === item.id,
									onClick: () => onTone(item.id),
									className: tone === item.id ? "flex h-8 min-w-[5.5rem] items-center justify-center bg-amber px-1.5 text-center text-[11px] leading-tight whitespace-normal text-bg" : "flex h-8 min-w-[5.5rem] items-center justify-center px-1.5 text-center text-[11px] leading-tight whitespace-normal text-muted",
									children: item.label
								}, item.id))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Speed",
						pressed: drawer === "speed",
						onClick: () => toggleDrawer("speed"),
						badge: `${speed}%`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Loop",
						pressed: loop,
						onClick: () => onLoop(!loop),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-col items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { children: "Tracks" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Part"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": "Part",
									value: trackIndex,
									onChange: (event) => onSelectTrack(Number(event.target.value)),
									className: "h-12 max-w-40 appearance-none rounded-lg border border-border bg-bg-elevated pr-8 pl-2 text-xs text-fg",
									children: song.tracks.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: index,
										children: displayTrackName(item.name)
									}, item.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pointer-events-none absolute -right-1 -bottom-1 rounded-full bg-amber px-1.5 text-xs text-bg",
									children: song.tracks.length
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Solo",
						pressed: trackSolo,
						onClick: () => onSoloTrack(trackIndex),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Mute",
						pressed: trackMuted,
						onClick: () => onMuteTrack(trackIndex),
						children: trackMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Count-in",
						pressed: countIn,
						onClick: () => onCountIn(!countIn),
						badge: String(countBeat ?? countBeats),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Metronome",
						pressed: metronome,
						onClick: () => onMetronome(!metronome),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetronomeIcon, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Export",
						onClick: onExport,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Print",
						onClick: onPrint,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Notes",
						pressed: drawer === "notes",
						onClick: () => toggleDrawer("notes"),
						badge: noteBadge(song),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyNote, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Settings",
						pressed: drawer === "settings",
						onClick: () => toggleDrawer("settings"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-5" })
					})
				]
			}),
			drawer === "speed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DrawerBox, {
				title: "Speed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: SPEEDS.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": `${value}%`,
						"aria-pressed": speed === value,
						onClick: () => onSpeed(value),
						className: speed === value ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg" : "h-11 rounded-lg border border-border px-3 text-sm text-muted",
						children: [value, "%"]
					}, value))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 flex items-center gap-3 text-xs text-muted",
					children: [
						"Playback speed",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Playback speed",
							type: "range",
							min: 50,
							max: 200,
							step: 5,
							value: speed,
							onChange: (e) => onSpeed(Number(e.target.value)),
							className: "flex-1"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-fg",
							children: [speed, "%"]
						})
					]
				})]
			}) : null,
			drawer === "notes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DrawerBox, {
				title: "Notes",
				children: [song.comments.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid gap-2",
					children: song.comments.map((comment, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-subtle",
							children: [
								comment.at,
								" · ",
								comment.author
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: comment.text })]
					}, index))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-subtle",
					children: "No bench notes yet."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3 flex gap-2",
					onSubmit: (event) => {
						event.preventDefault();
						const text = note.trim();
						if (!text) return;
						onAddNote(text);
						setNote("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Bench note",
						value: note,
						onChange: (e) => setNote(e.target.value),
						className: "h-11 min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 text-sm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "h-11 rounded-lg bg-amber px-3 text-sm text-bg",
						children: "Add"
					})]
				})]
			}) : null,
			drawer === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DrawerBox, {
				title: "Settings",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": legend,
					onClick: () => onLegend(!legend),
					className: "h-11 rounded-lg border border-border px-3 text-sm",
					children: legend ? "Hide legend" : "Show legend"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": sectionIndex === null,
						onClick: () => onSection(null),
						className: sectionIndex === null ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg" : "h-11 rounded-lg border border-border px-3 text-sm text-muted",
						children: "Whole song"
					}), sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": sectionIndex === index,
						onClick: () => onSection(index),
						className: sectionIndex === index ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg" : "h-11 rounded-lg border border-border px-3 text-sm text-muted",
						children: section.name
					}, `${section.name}-${index}`))]
				})]
			}) : null
		]
	});
}
function MetronomeIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7.2 21h9.6L19 7.2 12 3.2 5 7.2 7.2 21z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 18.5 16.8 7.2",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16.8",
				cy: "7.2",
				r: "1.35",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M9.2 21h5.6",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinecap: "round"
			})
		]
	});
}
function Header({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-xs tracking-widest text-subtle uppercase",
		children
	});
}
function Tile({ label, children, onClick, pressed = false, badge }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex shrink-0 flex-col items-center gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-label": label,
			"aria-pressed": pressed,
			onClick,
			className: pressed ? "relative inline-flex size-12 items-center justify-center rounded-lg bg-amber text-bg" : "relative inline-flex size-12 items-center justify-center rounded-lg border border-border bg-bg-elevated text-muted",
			children: [children, badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: pressed ? "absolute -right-1 -bottom-1 rounded-full bg-bg px-1.5 text-xs text-fg" : "absolute -right-1 -bottom-1 rounded-full bg-amber px-1.5 text-xs text-bg",
				children: badge
			}) : null]
		})]
	});
}
function DrawerBox({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 rounded-lg border border-border bg-bg-elevated px-3 py-3",
		role: "region",
		"aria-label": title,
		children
	});
}
function noteBadge(song) {
	const dated = [...song.comments].reverse().find((comment) => /^\d{4}-\d{2}-\d{2}$/.test(comment.at));
	if (!dated) return "";
	const [year, month, day] = dated.at.split("-");
	return `${month}/${day}/${year.slice(2)}`;
}
/** Tab Scout tone batch A, 30 Nov 2026. Validated before it is merged into SONG_TONES. */
var TONE_BATCH_A_NDJSON = "{\"type\":\"song_tone\",\"song_slug\":\"iron-man\",\"part_id\":\"riff\",\"section_ids\":[\"*\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"1965 Gibson SG Special\",\"pickup\":\"bridge P-90\",\"amp\":\"Laney Supergroup Mk1 100 W, bass input\",\"cab\":\"Laney 4x12, likely Celestion G12-25M\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1965 Gibson SG Special (bridge P-90)\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"Modified Dallas-Arbiter Rangemaster treble booster\",\"on\":true,\"settingNotes\":\"Boosts and cuts lows into the amp input. Claim confidence 0.9 (Iommi quote + Guitar World).\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Laney Supergroup Mk1 100 W\",\"on\":true,\"settingNotes\":\"Guitar World prints bass 0, middle/treble/presence 10, gain cranked, bass input. Magazine figure, not an Iommi quote. Claim confidence 0.85 for the amp, 0.6 for the knob figures.\"},{\"order\":4,\"role\":\"cab\",\"name\":\"Laney 4x12\",\"on\":true,\"settingNotes\":\"Speakers 'most likely' G12-25M per Guitar World; some cabs had Goodmans. Claim confidence 0.55.\"}],\"notes\":\"Paranoid-era (1970) studio rig. Natural power-tube overdrive pushed by a treble booster: crunchy and mid-honky, not a modern scooped or gated high-gain tone. Standard tuning on this album.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":3,\"mid\":7.5,\"treble\":6.5,\"presence\":6.5,\"tightness\":3,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"Tonal Recall: the secrets behind the guitar sounds of \\\"Iron Man\\\" and \\\"Pride and Joy\\\"\",\"url\":\"https://www.guitarworld.com/artists/tonal-recall-part-1\",\"published\":\"2017-11-06\",\"kind\":\"journalism\",\"note\":\"Chris Gill on the Paranoid-era Iron Man rig: 1965 SG Special (bridge P-90), modified Dallas-Arbiter Rangemaster, 100 W Laney Supergroup Mk1 into a Laney 4x12, standard tuning, light strings. Amp settings are printed by the magazine, not quoted from Iommi.\"},{\"title\":\"How Tony Iommi found the secret to his Black Sabbath tone\",\"url\":\"https://www.musicradar.com/artists/tony-iommi-secret-to-black-sabbath-electric-guitar-tone\",\"published\":\"2026-06-14\",\"kind\":\"interview\",\"note\":\"Iommi in his own words: he used the modified Rangemaster treble booster on all the early Sabbath albums, into the Laney, for overdrive; Laney from the first album on.\"},{\"title\":\"Classic Tracks: Black Sabbath's \\\"Paranoid\\\"\",\"url\":\"https://www.mixonline.com/recording/classic-tracks-black-sabbath-paranoid\",\"kind\":\"journalism\",\"note\":\"Session context: Paranoid was started at Regent Sound and finished (overdubs, mix) at Island Studios. No per-song amp detail.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Verified: SG + modified Rangemaster + Laney on this album. Not settled: cab speakers, exact amp knob positions, and the solo overdub (no separate lead track in this chart; no source names a wah or different amp for the Iron Man solo).\",\"song_key\":\"black-sabbath--iron-man\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"smoke-on-the-water\",\"part_id\":\"riff\",\"section_ids\":[\"*\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Black CBS-era (1968) Fender Stratocaster, maple board\",\"amp\":\"100 W Marshall with a 4x12, probably with a Vox AC30 as well (Blackmore's own hedge)\",\"cab\":\"Marshall 4x12\",\"mic\":\"Distance-miked, ambient room (Le Pavillon theater), per VG's reading of the record\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1968 Fender Stratocaster\",\"on\":true,\"settingNotes\":\"Plucked double-stop fourths with fingers. Claim confidence 0.9 (GP, VG, Fender).\"},{\"order\":2,\"role\":\"od\",\"name\":\"Hornby-Skewes treble booster (tabletop unit)\",\"on\":true,\"settingNotes\":\"Bite plus a little dirt. Claim confidence 0.88 (Blackmore to VG; GP).\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 100 W (and/or Vox AC30)\",\"on\":true,\"settingNotes\":\"Which amp carries the riff is not settled. Claim confidence 0.65. The 200 W Marshall Major is the live rig, not this record.\"},{\"order\":4,\"role\":\"reverb\",\"name\":\"Short plate reverb at mixdown\",\"on\":true,\"settingNotes\":\"Per Fender's track article. Claim confidence 0.7.\"}],\"notes\":\"Machine Head sessions, Montreux, Dec 1971, Rolling Stones Mobile. Basic track at Le Pavillon. Moderate crunch from a booster into a cranked amp, roomy rather than stack-like.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":4.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":2,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tones: \\\"Smoke On the Water\\\" – Deep Purple\",\"url\":\"https://www.guitarplayer.com/players/classic-tones-smoke-on-the-water-deep-purple\",\"published\":\"2021-07-22\",\"kind\":\"journalism\",\"note\":\"CBS-era maple-board Strat, riff plucked as double-stop fourths; Marshall and Vox both in use then; Hornby-Skewes treble booster for bite and a little dirt; solo cut later at the Grand Hotel on the neck pickup with the amp isolated.\"},{\"title\":\"Pop 'N Hiss: Deep Purple's Machine Head\",\"url\":\"https://www.vintageguitar.com/73283/pop-n-hiss-deep-purples-machine-head/\",\"kind\":\"interview\",\"note\":\"Blackmore to VG (2017): a 100 W Marshall with a 4x12, probably the Vox too, and a Hornby-Skewes tabletop treble booster. Warns the 200 W Marshall Major was the live rig; the riff sounds ambient/distance-miked and 'not stack-like'.\"},{\"title\":\"One Track Mind: There's no Smoke on the Water without fire\",\"url\":\"https://www.fender.com/articles/fender-performances/one-track-mind-theres-no-smoke-on-the-water-without-fire\",\"kind\":\"journalism\",\"note\":\"Black 1968 Strat; short plate reverb on the guitar; echo on the solo from Blackmore's Revox tape machine; guitar panned left, organ through a Marshall in unison on the right.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Guitar and treble booster are well sourced. The amp (Marshall vs Vox) and the pickup used on the riff are not; pickup left null. Playback knobs are our starting point.\",\"song_key\":\"deep-purple--smoke-on-the-water\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"smoke-on-the-water\",\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Verse\",\"Chorus\",\"Outro\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Black CBS-era (1968) Fender Stratocaster, maple board\",\"amp\":\"100 W Marshall with a 4x12, probably with a Vox AC30 as well (Blackmore's own hedge)\",\"cab\":\"Marshall 4x12\",\"mic\":\"Distance-miked, ambient room (Le Pavillon theater), per VG's reading of the record\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1968 Fender Stratocaster\",\"on\":true,\"settingNotes\":\"Plucked double-stop fourths with fingers. Claim confidence 0.9 (GP, VG, Fender).\"},{\"order\":2,\"role\":\"od\",\"name\":\"Hornby-Skewes treble booster (tabletop unit)\",\"on\":true,\"settingNotes\":\"Bite plus a little dirt. Claim confidence 0.88 (Blackmore to VG; GP).\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 100 W (and/or Vox AC30)\",\"on\":true,\"settingNotes\":\"Which amp carries the riff is not settled. Claim confidence 0.65. The 200 W Marshall Major is the live rig, not this record.\"},{\"order\":4,\"role\":\"reverb\",\"name\":\"Short plate reverb at mixdown\",\"on\":true,\"settingNotes\":\"Per Fender's track article. Claim confidence 0.7.\"}],\"notes\":\"Machine Head sessions, Montreux, Dec 1971, Rolling Stones Mobile. Basic track at Le Pavillon. Moderate crunch from a booster into a cranked amp, roomy rather than stack-like.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":4.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":2,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.75,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tones: \\\"Smoke On the Water\\\" – Deep Purple\",\"url\":\"https://www.guitarplayer.com/players/classic-tones-smoke-on-the-water-deep-purple\",\"published\":\"2021-07-22\",\"kind\":\"journalism\",\"note\":\"CBS-era maple-board Strat, riff plucked as double-stop fourths; Marshall and Vox both in use then; Hornby-Skewes treble booster for bite and a little dirt; solo cut later at the Grand Hotel on the neck pickup with the amp isolated.\"},{\"title\":\"Pop 'N Hiss: Deep Purple's Machine Head\",\"url\":\"https://www.vintageguitar.com/73283/pop-n-hiss-deep-purples-machine-head/\",\"kind\":\"interview\",\"note\":\"Blackmore to VG (2017): a 100 W Marshall with a 4x12, probably the Vox too, and a Hornby-Skewes tabletop treble booster. Warns the 200 W Marshall Major was the live rig; the riff sounds ambient/distance-miked and 'not stack-like'.\"},{\"title\":\"One Track Mind: There's no Smoke on the Water without fire\",\"url\":\"https://www.fender.com/articles/fender-performances/one-track-mind-theres-no-smoke-on-the-water-without-fire\",\"kind\":\"journalism\",\"note\":\"Black 1968 Strat; short plate reverb on the guitar; echo on the solo from Blackmore's Revox tape machine; guitar panned left, organ through a Marshall in unison on the right.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"The record has one main guitar; these lead-track sections double the riff, so they share the riff tone. The chart's lead Chorus line is not tied to a separate sourced tone.\",\"song_key\":\"deep-purple--smoke-on-the-water\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"smoke-on-the-water\",\"part_id\":\"lead\",\"section_ids\":[\"Solo\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"1968 Fender Stratocaster\",\"pickup\":\"neck\",\"amp\":\"Marshall and/or Vox, isolated in a separate room at the Grand Hotel\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1968 Fender Stratocaster (neck pickup)\",\"on\":true,\"settingNotes\":\"Neck pickup per Guitar Player. Claim confidence 0.75 (single source).\"},{\"order\":2,\"role\":\"od\",\"name\":\"Hornby-Skewes treble booster\",\"on\":true,\"settingNotes\":\"VG says the solo 'likely' used the Strat/booster/Vox combination. Claim confidence 0.6.\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Vox AC30 likely, Marshall possible\",\"on\":true},{\"order\":4,\"role\":\"delay\",\"name\":\"Revox tape echo\",\"on\":true,\"settingNotes\":\"Echo on the solo per Fender's track article. Claim confidence 0.7.\"},{\"order\":5,\"role\":\"reverb\",\"name\":\"Short plate reverb\",\"on\":true}],\"notes\":\"Solo overdubbed later at the Grand Hotel, not at Le Pavillon. Warmer and rounder than the riff.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5,\"mid\":6.5,\"treble\":5,\"presence\":5,\"compression\":3,\"chorus\":0,\"delay\":3,\"reverb\":3,\"loFi\":0},\"confidence\":0.72,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tones: \\\"Smoke On the Water\\\" – Deep Purple\",\"url\":\"https://www.guitarplayer.com/players/classic-tones-smoke-on-the-water-deep-purple\",\"published\":\"2021-07-22\",\"kind\":\"journalism\",\"note\":\"CBS-era maple-board Strat, riff plucked as double-stop fourths; Marshall and Vox both in use then; Hornby-Skewes treble booster for bite and a little dirt; solo cut later at the Grand Hotel on the neck pickup with the amp isolated.\"},{\"title\":\"Pop 'N Hiss: Deep Purple's Machine Head\",\"url\":\"https://www.vintageguitar.com/73283/pop-n-hiss-deep-purples-machine-head/\",\"kind\":\"interview\",\"note\":\"Blackmore to VG (2017): a 100 W Marshall with a 4x12, probably the Vox too, and a Hornby-Skewes tabletop treble booster. Warns the 200 W Marshall Major was the live rig; the riff sounds ambient/distance-miked and 'not stack-like'.\"},{\"title\":\"One Track Mind: There's no Smoke on the Water without fire\",\"url\":\"https://www.fender.com/articles/fender-performances/one-track-mind-theres-no-smoke-on-the-water-without-fire\",\"kind\":\"journalism\",\"note\":\"Black 1968 Strat; short plate reverb on the guitar; echo on the solo from Blackmore's Revox tape machine; guitar panned left, organ through a Marshall in unison on the right.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Neck pickup (GP) and Revox echo (Fender) each have one source. Amp for the solo is VG's inference.\",\"song_key\":\"deep-purple--smoke-on-the-water\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"sweet-child-o-mine\",\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Verse\",\"Chorus\",\"Outro\"],\"era\":\"album\",\"tuning_link\":\"HALF\",\"rig\":{\"guitar\":\"Kris Derrig 1959 Les Paul replica\",\"amp\":\"Rented S.I.R. modded Marshall (Stock #36; Slash believed it was #39): Super Lead-era head with an added preamp stage, master volume, EL34s\",\"cab\":\"Marshall 4x12\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kris Derrig '59 Les Paul replica (Seymour Duncan Alnico II)\",\"on\":true,\"settingNotes\":\"Used for the whole record. Claim confidence 0.92 (Slash via MusicRadar; Guitar.com; LA Weekly/Clink).\"},{\"order\":9,\"role\":\"amp\",\"name\":\"S.I.R. modded Marshall (Stock #36)\",\"on\":true,\"settingNotes\":\"Marshall on everything but the clean bits (Slash). Stock number per Guitar.com. Claim confidence 0.88.\"},{\"order\":10,\"role\":\"cab\",\"name\":\"Marshall 4x12\",\"on\":true}],\"notes\":\"Appetite overdubs at Take One with Mike Clink, 1987. Hot-rodded Marshall crunch, singing and mid-forward; Slash says he avoided boosts. No source names the intro pickup, so it is left null.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":4.5,\"mid\":6.5,\"treble\":6,\"presence\":6,\"compression\":3,\"chorus\":0,\"delay\":2,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.85,\"status\":\"verified\",\"sources\":[{\"title\":\"Slash tells the story of Sweet Child O' Mine\",\"url\":\"https://www.musicradar.com/news/guns-n-roses-sweet-child-o-mine-song-story-slash-interview\",\"published\":\"2022-06-10\",\"kind\":\"interview\",\"note\":\"Slash: everything on this song went through a Marshall except the clean bits, which went through a Roland JC-120 that was in the studio; the Derrig replica was used for the whole record.\"},{\"title\":\"The gear used by Slash on Guns N' Roses' Appetite For Destruction\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-slash-guns-n-roses-appetite-for-destruction/\",\"kind\":\"journalism\",\"note\":\"Kris Derrig '59 Les Paul replica with Seymour Duncan Alnico II pickups for the overdubs; rented S.I.R. modded Marshall (delivered as Stock #36, not the requested #39) with extra preamp stage, master volume, EL34s; Marshall 4x12; Cry Baby wah, MXR chorus and Roland SRV-2000 in the album kit.\"},{\"title\":\"How a custom guitar made in Redondo Beach saved Appetite for Destruction\",\"url\":\"https://www.laweekly.com/how-a-custom-guitar-made-in-redondo-beach-saved-appetite-for-destruction/\",\"published\":\"2016-04-11\",\"kind\":\"journalism\",\"note\":\"Mike Clink on hearing the Derrig at Take One: they knew at once it was Slash's tone for the record; basic tracks at Rumbo, Slash's parts redone at Take One.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Verified: Derrig replica into the rented Marshall. Not settled: intro pickup position, and whether the intro's ambience is a Roland SRV-2000 (Guitar.com ties that trick to Welcome to the Jungle, not this song). Slash says the song's clean bits went through a Roland JC-120; this chart has no separate clean part, so they are not mapped here. Playback knobs are our starting point.\",\"song_key\":\"guns-n-roses--sweet-child-o-mine\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"sweet-child-o-mine\",\"part_id\":\"lead\",\"section_ids\":[\"Solo\"],\"era\":\"album\",\"tuning_link\":\"HALF\",\"rig\":{\"guitar\":\"Kris Derrig 1959 Les Paul replica\",\"pickup\":\"neck for the first half, bridge for the fast second half\",\"amp\":\"Rented S.I.R. modded Marshall (Stock #36; Slash believed it was #39): Super Lead-era head with an added preamp stage, master volume, EL34s\",\"cab\":\"Marshall 4x12\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kris Derrig '59 Les Paul replica (Seymour Duncan Alnico II)\",\"on\":true,\"settingNotes\":\"Used for the whole record. Claim confidence 0.92 (Slash via MusicRadar; Guitar.com; LA Weekly/Clink).\"},{\"order\":2,\"role\":\"wah\",\"name\":\"Dunlop Cry Baby wah\",\"on\":true,\"settingNotes\":\"On the second-half overdub (Slash, Guitar World). Model per Guitar.com. Claim confidence 0.85.\"},{\"order\":9,\"role\":\"amp\",\"name\":\"S.I.R. modded Marshall (Stock #36)\",\"on\":true,\"settingNotes\":\"Marshall on everything but the clean bits (Slash). Stock number per Guitar.com. Claim confidence 0.88.\"},{\"order\":10,\"role\":\"cab\",\"name\":\"Marshall 4x12\",\"on\":true}],\"notes\":\"Two takes: a melodic first half on the neck pickup, then an overdubbed bridge-pickup wah section. One chart section covers both.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":5,\"mid\":7,\"treble\":5.5,\"presence\":5.5,\"compression\":3,\"chorus\":0,\"delay\":2,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.86,\"status\":\"verified\",\"sources\":[{\"title\":\"Slash & Izzy Stradlin on making Appetite for Destruction\",\"url\":\"https://www.guitarworld.com/features/slash-izzy-stradlin-guns-n-roses-appetite-destruction\",\"published\":\"2022-07-21\",\"kind\":\"interview\",\"note\":\"Slash: first half of the solo on the neck pickup, then the bridge pickup for the faster wah section, which was a separate overdub; amp in the room while he played from the control room.\"},{\"title\":\"Slash tells the story of Sweet Child O' Mine\",\"url\":\"https://www.musicradar.com/news/guns-n-roses-sweet-child-o-mine-song-story-slash-interview\",\"published\":\"2022-06-10\",\"kind\":\"interview\",\"note\":\"Slash: everything on this song went through a Marshall except the clean bits, which went through a Roland JC-120 that was in the studio; the Derrig replica was used for the whole record.\"},{\"title\":\"The gear used by Slash on Guns N' Roses' Appetite For Destruction\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-slash-guns-n-roses-appetite-for-destruction/\",\"kind\":\"journalism\",\"note\":\"Kris Derrig '59 Les Paul replica with Seymour Duncan Alnico II pickups for the overdubs; rented S.I.R. modded Marshall (delivered as Stock #36, not the requested #39) with extra preamp stage, master volume, EL34s; Marshall 4x12; Cry Baby wah, MXR chorus and Roland SRV-2000 in the album kit.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"The section holds both halves, so this patch sits between the warm neck tone and the brighter bridge/wah tone. The engine has no wah yet.\",\"song_key\":\"guns-n-roses--sweet-child-o-mine\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"sweet-child-o-mine\",\"part_id\":\"rhythm\",\"section_ids\":[\"*\"],\"era\":\"album\",\"tuning_link\":\"HALF\",\"rig\":{\"guitar\":\"Gibson ES-175D (white, 1987), per auction provenance\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson ES-175D\",\"on\":true,\"settingNotes\":\"Album-level claim from one auction source; not tied to this song. Claim confidence 0.55.\"}],\"notes\":\"Izzy Stradlin's rhythm part, from the basic tracks. No reliable source names his Appetite amp; left null rather than guessed. Character: medium crunch chords under Slash.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":5,\"mid\":6,\"treble\":5.5,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Izzy Stradlin's guitar used during Appetite for Destruction sessions to be auctioned\",\"url\":\"https://blabbermouth.net/news/izzy-stradlins-guitar-used-during-guns-n-roses-appetite-for-destruction-sessions-to-be-auctioned\",\"published\":\"2021-03-19\",\"kind\":\"journalism\",\"note\":\"Auction listing says Izzy's white 1987 Gibson ES-175D was used for the Appetite recordings; provenance confirmed by former managers. Not song-specific; no amp named.\"},{\"title\":\"Slash & Izzy Stradlin on making Appetite for Destruction\",\"url\":\"https://www.guitarworld.com/features/slash-izzy-stradlin-guns-n-roses-appetite-destruction\",\"published\":\"2022-07-21\",\"kind\":\"interview\",\"note\":\"Slash: first half of the solo on the neck pickup, then the bridge pickup for the faster wah section, which was a separate overdub; amp in the room while he played from the control room.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Izzy's amp and guitar on this song are unconfirmed. Forum claims (Mesa Mk III, ES-125) were not used.\",\"song_key\":\"guns-n-roses--sweet-child-o-mine\",\"scout_run\":\"toneA-2026-11-30T21:02Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"stairway-to-heaven\",\"part_id\":\"gtr\",\"section_ids\":[\"Intro\",\"Verse\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Harmony Sovereign H1260 acoustic (c. 1962)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Harmony Sovereign H1260\",\"on\":true,\"settingNotes\":\"Fingerpicked six-string acoustic. Claim confidence 0.85 (Guitar.com; Wikipedia, secondary).\"},{\"order\":2,\"role\":\"mic\",\"name\":\"Miked acoustic (mic not documented)\",\"on\":true}],\"notes\":\"Led Zeppelin IV sessions (Island Studios / Headley Grange, 1970–71). The later layered middle section adds a Fender Electric XII, reportedly DI; this chart has no section for it.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":1.5,\"bass\":5,\"mid\":5,\"treble\":6,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.82,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The gear used by Jimmy Page on Led Zeppelin IV\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jimmy-page-on-led-zeppelin-iv/\",\"kind\":\"journalism\",\"note\":\"Harmony Sovereign H1260 is the acoustic on Stairway; Fender Electric XII reportedly straight into the desk; the solo was the Dragon Telecaster, reportedly through the (modified) Supro from the first album.\"},{\"title\":\"Stairway to Heaven (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Stairway_to_Heaven\",\"kind\":\"journalism\",\"note\":\"Summarises the Harmony Sovereign / Electric XII / Telecaster credits and Page's 'could have been a Marshall, but I can't remember' about the solo amp, citing Guitar World. Secondary source.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Acoustic identity rests on one gear feature plus Wikipedia, so it stays needs-review. The Electric XII layers are not mapped because the chart has no middle section.\",\"song_key\":\"led-zeppelin--stairway-to-heaven\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"stairway-to-heaven\",\"part_id\":\"gtr\",\"section_ids\":[\"Solo\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"1959 'Dragon' Fender Telecaster (from Jeff Beck)\",\"amp\":\"Supro combo (modified) reportedly; Page has said it could have been a Marshall\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1959 Dragon Telecaster\",\"on\":true,\"settingNotes\":\"Page chose it for the Tele's bite. Claim confidence 0.92 (Page via Louder; Guitar.com).\"},{\"order\":2,\"role\":\"amp\",\"name\":\"Supro (or Marshall)\",\"on\":true,\"settingNotes\":\"Claim confidence 0.6; Page himself is unsure.\"}],\"notes\":\"Solo overdubbed last at Island Studios, a few takes, picked the best. Electric, bitey single-coil lead, not an acoustic.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":4,\"mid\":6.5,\"treble\":7,\"presence\":6,\"compression\":3,\"chorus\":0,\"delay\":1,\"reverb\":2,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Jimmy Page: the story behind the Stairway To Heaven guitar solo\",\"url\":\"https://www.loudersound.com/bands-artists/jimmy-page-stairway-to-heaven-guitar-solo-interview\",\"kind\":\"interview\",\"note\":\"Page: he got the Telecaster out for the solo, wanting its bite after playing Les Pauls; the same Tele Jeff Beck gave him; solo added last, over 12-strings and a bottleneck part already on tape.\"},{\"title\":\"The gear used by Jimmy Page on Led Zeppelin IV\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jimmy-page-on-led-zeppelin-iv/\",\"kind\":\"journalism\",\"note\":\"Harmony Sovereign H1260 is the acoustic on Stairway; Fender Electric XII reportedly straight into the desk; the solo was the Dragon Telecaster, reportedly through the (modified) Supro from the first album.\"},{\"title\":\"Stairway to Heaven (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Stairway_to_Heaven\",\"kind\":\"journalism\",\"note\":\"Summarises the Harmony Sovereign / Electric XII / Telecaster credits and Page's 'could have been a Marshall, but I can't remember' about the solo amp, citing Guitar World. Secondary source.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Guitar is well sourced; the amp is not (Supro vs Marshall). This chart puts the solo on the 'Acoustic' track, so the track tone (acoustic) is wrong for this section.\",\"song_key\":\"led-zeppelin--stairway-to-heaven\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"hotel-california\",\"part_id\":\"arp\",\"section_ids\":[\"Intro\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Takamine 12-string acoustic with a DeArmond pickup (Felder)\",\"amp\":\"Pickup feed to a pair of small Orange amps / Echoplex and Leslie, miked in stereo\",\"mic\":\"Neumann KM84 on the acoustic, center\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Takamine 12-string + DeArmond pickup\",\"on\":true},{\"order\":2,\"role\":\"mic\",\"name\":\"Neumann KM84 (acoustic, center)\",\"on\":true},{\"order\":3,\"role\":\"delay\",\"name\":\"Maestro Echoplex (pickup path)\",\"on\":true,\"settingNotes\":\"Per Felder. Claim confidence 0.85.\"},{\"order\":4,\"role\":\"chorus\",\"name\":\"Leslie / stereo chorus between two amps (pickup path)\",\"on\":true,\"settingNotes\":\"Felder says Leslie; Szymczyk describes two small Orange amps with a chorus moving between them. Claim confidence 0.85.\"}],\"notes\":\"Dry miked 12-string in the middle, swirling processed pickup signal left and right.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":2,\"bass\":4.5,\"mid\":5,\"treble\":6.5,\"presence\":5,\"compression\":2,\"chorus\":5,\"delay\":2,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"Don Felder on the guitar gear behind classic Eagles albums (2013 GW interview)\",\"url\":\"https://www.guitarworld.com/features/don-felder-eagles-dear-guitar-2013\",\"published\":\"2022-09-21\",\"kind\":\"interview\",\"note\":\"Felder: intro is a Takamine 12-string with a DeArmond pickup, miked in the center, pickup sent through an Echoplex and a Leslie in stereo; electrics were his '59 Les Paul straight into a cranked narrow-panel tweed Deluxe; he starts the solo, Walsh on a Telecaster for contrast.\"},{\"title\":\"A guide to Joe Walsh and Don Felder's Hotel California gear\",\"url\":\"https://www.guitarworld.com/artists/guitarists/the-eagles-hotel-california-guitar-gear\",\"published\":\"2026-06-29\",\"kind\":\"journalism\",\"note\":\"Szymczyk: KM84s on acoustics; Felder's pickup ran to a pair of small Orange amps miked in stereo with a chorus flowing between them. Walsh (Total Guitar 2012): a Tele 'through, I think, the Roland Cube'.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Felder (Echoplex + Leslie) and Szymczyk (two Orange amps with chorus) describe the processed side differently; both agree on a stereo swirl around a dry center acoustic.\",\"song_key\":\"eagles--hotel-california\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"hotel-california\",\"part_id\":\"arp\",\"section_ids\":[\"Verse\",\"Chorus\",\"Solo\",\"Outro\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"12-string acoustic (Felder's Takamine in the intro; Frey also played 12-string on the album)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"12-string acoustic\",\"on\":true}],\"notes\":\"No source says whether the swirl treatment continues past the intro.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":2,\"bass\":4.5,\"mid\":5,\"treble\":6.5,\"presence\":5,\"compression\":2,\"chorus\":3,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.6,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Don Felder on the guitar gear behind classic Eagles albums (2013 GW interview)\",\"url\":\"https://www.guitarworld.com/features/don-felder-eagles-dear-guitar-2013\",\"published\":\"2022-09-21\",\"kind\":\"interview\",\"note\":\"Felder: intro is a Takamine 12-string with a DeArmond pickup, miked in the center, pickup sent through an Echoplex and a Leslie in stereo; electrics were his '59 Les Paul straight into a cranked narrow-panel tweed Deluxe; he starts the solo, Walsh on a Telecaster for contrast.\"},{\"title\":\"Classic Tracks: The Eagles 'Hotel California'\",\"url\":\"https://www.soundonsound.com/techniques/classic-tracks-eagles-hotel-california\",\"published\":\"2010-09\",\"kind\":\"interview\",\"note\":\"Szymczyk: album split between Record Plant LA and Criteria Miami; gobos for electrics; 'as far as the guitar amps went, it was a case of whatever worked.'\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Who plays the arpeggio after the intro, and with what processing, is not sourced.\",\"song_key\":\"eagles--hotel-california\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"hotel-california\",\"part_id\":\"lead\",\"section_ids\":[\"Solo\",\"Outro\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Felder: 1959 Gibson Les Paul. Walsh: Fender Telecaster\",\"amp\":\"Felder: narrow-panel Fender tweed Deluxe, cranked. Walsh: probably a Roland Cube (his 'I think')\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1959 Les Paul (Felder)\",\"on\":true,\"settingNotes\":\"Guitar straight into the amp, no pedals. Claim confidence 0.9.\"},{\"order\":2,\"role\":\"amp\",\"name\":\"Fender tweed Deluxe, cranked\",\"on\":true,\"settingNotes\":\"Claim confidence 0.88 (Felder, GW 2013, repeated in GW 2026).\"},{\"order\":3,\"role\":\"other\",\"name\":\"Walsh: Telecaster into Roland Cube (alternate voice)\",\"on\":false,\"settingNotes\":\"Walsh's own hedge. Claim confidence 0.65.\"}],\"notes\":\"Felder starts the solo; he and Walsh trade, then harmonize in the outro. Humbucker-into-tweed vs single-coil Tele kept the two voices apart.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5,\"mid\":6.5,\"treble\":5.5,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":1.5,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.82,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Don Felder on the guitar gear behind classic Eagles albums (2013 GW interview)\",\"url\":\"https://www.guitarworld.com/features/don-felder-eagles-dear-guitar-2013\",\"published\":\"2022-09-21\",\"kind\":\"interview\",\"note\":\"Felder: intro is a Takamine 12-string with a DeArmond pickup, miked in the center, pickup sent through an Echoplex and a Leslie in stereo; electrics were his '59 Les Paul straight into a cranked narrow-panel tweed Deluxe; he starts the solo, Walsh on a Telecaster for contrast.\"},{\"title\":\"A guide to Joe Walsh and Don Felder's Hotel California gear\",\"url\":\"https://www.guitarworld.com/artists/guitarists/the-eagles-hotel-california-guitar-gear\",\"published\":\"2026-06-29\",\"kind\":\"journalism\",\"note\":\"Szymczyk: KM84s on acoustics; Felder's pickup ran to a pair of small Orange amps miked in stereo with a chorus flowing between them. Walsh (Total Guitar 2012): a Tele 'through, I think, the Roland Cube'.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"One chart track holds both players. This patch follows Felder's Les Paul/tweed tone; Walsh's Tele passages would be brighter and thinner. Splitting the solo into Felder and Walsh tracks would fix this.\",\"song_key\":\"eagles--hotel-california\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"hotel-california\",\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Verse\",\"Chorus\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Les Paul or Telecaster (not sourced per fill)\",\"chain\":[{\"order\":1,\"role\":\"amp\",\"name\":\"Electric fills, amp not documented\",\"on\":true}],\"notes\":\"Szymczyk: lots of Les Paul and Telecaster throughout the album, amps 'whatever worked'.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4.5,\"bass\":5,\"mid\":6,\"treble\":5.5,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":1.5,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.55,\"status\":\"needs-review\",\"sources\":[{\"title\":\"A guide to Joe Walsh and Don Felder's Hotel California gear\",\"url\":\"https://www.guitarworld.com/artists/guitarists/the-eagles-hotel-california-guitar-gear\",\"published\":\"2026-06-29\",\"kind\":\"journalism\",\"note\":\"Szymczyk: KM84s on acoustics; Felder's pickup ran to a pair of small Orange amps miked in stereo with a chorus flowing between them. Walsh (Total Guitar 2012): a Tele 'through, I think, the Roland Cube'.\"},{\"title\":\"Classic Tracks: The Eagles 'Hotel California'\",\"url\":\"https://www.soundonsound.com/techniques/classic-tracks-eagles-hotel-california\",\"published\":\"2010-09\",\"kind\":\"interview\",\"note\":\"Szymczyk: album split between Record Plant LA and Criteria Miami; gobos for electrics; 'as far as the guitar amps went, it was a case of whatever worked.'\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Which player and rig plays the fills before the solo is not documented.\",\"song_key\":\"eagles--hotel-california\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n{\"type\":\"song_tone\",\"song_slug\":\"blackbird\",\"part_id\":\"gtr\",\"section_ids\":[\"*\"],\"era\":\"album\",\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Martin D-28, right-handed, strung for a left-handed player\",\"mic\":\"Separate mics for voice, guitar and foot-tapping plus a room mic, Abbey Road Studio Two (guitar mic model not documented)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Martin D-28\",\"on\":true,\"settingNotes\":\"Claim confidence 0.9 (Paul McCartney Project; MusicRadar).\"},{\"order\":2,\"role\":\"mic\",\"name\":\"Close mic + Studio Two room mic\",\"on\":true}],\"notes\":\"Recorded live by Paul alone on 11 June 1968, no overdubs on the guitar. Dry, close and warm, with a little natural room.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":1.5,\"bass\":5,\"mid\":5,\"treble\":6,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"Recording \\\"Blackbird\\\", \\\"Revolution 9\\\" • Jun 11, 1968\",\"url\":\"https://www.the-paulmccartney-project.com/session/recording-blackbird-revolution-9/\",\"kind\":\"tech-notes\",\"note\":\"Paul alone in Abbey Road Studio Two on a Martin D-28; only voice, guitar and foot-tapping (separately miked, per Emerick).\"},{\"title\":\"The story of the Beatles' Blackbird\",\"url\":\"https://www.musicradar.com/artists/the-beatles-blackbird-repub\",\"published\":\"2026-04-12\",\"kind\":\"journalism\",\"note\":\"Martin D-28 strung upside down; Emerick recalled takes outside the echo chamber for an open-air feel, which Ken Scott disputes.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knobs are our own starting point written from the research, not the artist's settings.\"}],\"disagreements\":\"Emerick's 'recorded outside the echo chamber' story is disputed by Ken Scott, so the ambience is kept modest. The live acoustic track tone already fits; this row only adds the sourced rig.\",\"song_key\":\"the-beatles--blackbird\",\"scout_run\":\"toneA-2026-11-30T21:10Z\"}\n";
/** Tab Scout tone batch B, 30 Nov 2026. Validated before it is merged into SONG_TONES. */
var TONE_BATCH_B_NDJSON = "{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"seven-nation-army\",\"part_id\":\"riff\",\"section_ids\":[\"Intro\",\"Verse\",\"Pre-chorus\",\"Chorus\",\"Outro\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Early Kay K6533 archtop hollowbody (single neck pickup), kept in open A\",\"pickup\":\"neck single-coil (only pickup)\",\"volume\":null,\"amp\":\"Two amps miked on separate tracks (Liam Watson). Named as Silvertone 1485 into its 6x10 (Guitar World, Guitar.com) with a Fender Twin Reverb (Guitar.com). Whether the Silvertone was at Toe Rag is disputed.\",\"cab\":\"Silvertone 6x10 (Jensen C10Q) if the Silvertone was used; otherwise unknown\",\"mic\":\"AKG and Shure dynamics, one per amp (Watson)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kay K6533 archtop, neck pickup only, open A\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"DigiTech Whammy (WH-4)\",\"on\":true,\"settingNotes\":\"One octave down for the 'bass' riff.\"},{\"order\":3,\"role\":\"fuzz\",\"name\":\"Electro-Harmonix Big Muff Pi\",\"on\":false,\"settingNotes\":\"Off for the octave 'bass' line.\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Two amps miked at once (Silvertone 1485 and/or Fender Twin Reverb; contested)\",\"on\":true}],\"notes\":\"Claim confidence: Kay plus Whammy octave-down on this riff 0.92 (three sources); Big Muff after Whammy in the chain 0.88; amp identity 0.5. Character: thick, low, only slightly gritty, not fuzz. Tracked live to 8-track at Toe Rag.\"},\"playback\":{\"family\":\"crunch\",\"gain\":3.5,\"bass\":6.5,\"mid\":5,\"treble\":4,\"presence\":3.5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":1},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"The secrets behind Jack White's guitar tone on the White Stripes' Seven Nation Army\",\"url\":\"https://www.guitarworld.com/features/the-secrets-behind-jack-whites-guitar-tone-on-the-white-stripes-seven-nation-army\",\"published\":\"2020-07-09\",\"kind\":\"journalism\",\"note\":\"Kay K6533 archtop, single neck pickup, open A; Whammy one octave down for the 'bass' riff; slide chords that are only mildly overdriven; overdubbed slide solo through a Big Muff placed after the Whammy. Lists a Silvertone 1485 with 6x10 as the amp. Its printed knob values are the magazine's, not used here.\"},{\"title\":\"The gear used by Jack White on The White Stripes' Elephant\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jack-white-on-the-white-stripes-elephant/\",\"published\":\"2023-09-12\",\"kind\":\"journalism\",\"note\":\"Seven Nation Army was recorded on the Kay with the Whammy set an octave down; Big Muff after the Whammy is heard on the song. Says the Silvertone 1485 and a Fender Twin Reverb (for reverb) were the two amps on Elephant.\"},{\"title\":\"Can't ignore the Elephant in the control room (Super 8, episode 3)\",\"url\":\"https://www.newcutstudios.co.uk/cant-ignore-the-elephant-in-the-control-room\",\"kind\":\"tech-notes\",\"note\":\"Cites engineer Liam Watson (BMI, 2006): Jack's guitar went through two separately miked amps (AKG and Shure dynamics), each on its own track of the 8-track. Kay neck pickup went Whammy then Muff. The author, a touring tech, doubts the Silvertone was used at Toe Rag and suggests a Twin plus studio amps; this is his inference.\"},{\"title\":\"Jack White on the sounds that drive the White Stripes, Raconteurs and Dead Weather\",\"url\":\"https://www.guitarplayer.com/players/jack-white-on-the-sounds-that-drive-the-white-stripes-raconteurs-and-dead-weather\",\"published\":\"2010-09-09\",\"kind\":\"interview\",\"note\":\"Jack: the only pedals in the White Stripes were a Big Muff and a DigiTech Whammy; the hollowbody Kay was kept in open A for slide.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Amp is contested: Guitar World and Guitar.com name the Silvertone 1485 (plus a Twin for reverb per Guitar.com); a touring tech's analysis of Watson's notes doubts the Silvertone and points to a Twin and studio amps. fret² charts this in standard tuning; the record was played on the Kay in open A. Our playback has no octave shifter, so the octave-down effect must come from the chart pitch.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"the-white-stripes--seven-nation-army\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"seven-nation-army\",\"part_id\":\"riff\",\"section_ids\":[\"Slide break\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Kay K6533, open A, played with a slide\",\"pickup\":\"neck single-coil\",\"amp\":\"Two amps miked on separate tracks (Liam Watson). Named as Silvertone 1485 into its 6x10 (Guitar World, Guitar.com) with a Fender Twin Reverb (Guitar.com). Whether the Silvertone was at Toe Rag is disputed.\",\"mic\":\"Same two-amp setup; Watson says the lead part was mixed to the last free track\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kay K6533 archtop, neck pickup only, open A\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"DigiTech Whammy (WH-4)\",\"on\":true,\"settingNotes\":\"One octave down for the 'bass' riff.\"},{\"order\":3,\"role\":\"fuzz\",\"name\":\"Electro-Harmonix Big Muff Pi\",\"on\":true,\"settingNotes\":\"After the Whammy. Raucous, sustained slide distortion.\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Two amps miked at once (Silvertone 1485 and/or Fender Twin Reverb; contested)\",\"on\":true}],\"notes\":\"Claim confidence: Big Muff on the overdubbed slide solo 0.88; Whammy engaged during the solo 0.6 (the chain order is sourced, whether it is octave-down here is not).\"},\"playback\":{\"family\":\"fuzz\",\"gain\":8,\"bass\":5,\"mid\":6,\"treble\":6,\"presence\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.86,\"status\":\"verified\",\"sources\":[{\"title\":\"The secrets behind Jack White's guitar tone on the White Stripes' Seven Nation Army\",\"url\":\"https://www.guitarworld.com/features/the-secrets-behind-jack-whites-guitar-tone-on-the-white-stripes-seven-nation-army\",\"published\":\"2020-07-09\",\"kind\":\"journalism\",\"note\":\"Kay K6533 archtop, single neck pickup, open A; Whammy one octave down for the 'bass' riff; slide chords that are only mildly overdriven; overdubbed slide solo through a Big Muff placed after the Whammy. Lists a Silvertone 1485 with 6x10 as the amp. Its printed knob values are the magazine's, not used here.\"},{\"title\":\"The gear used by Jack White on The White Stripes' Elephant\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jack-white-on-the-white-stripes-elephant/\",\"published\":\"2023-09-12\",\"kind\":\"journalism\",\"note\":\"Seven Nation Army was recorded on the Kay with the Whammy set an octave down; Big Muff after the Whammy is heard on the song. Says the Silvertone 1485 and a Fender Twin Reverb (for reverb) were the two amps on Elephant.\"},{\"title\":\"Can't ignore the Elephant in the control room (Super 8, episode 3)\",\"url\":\"https://www.newcutstudios.co.uk/cant-ignore-the-elephant-in-the-control-room\",\"kind\":\"tech-notes\",\"note\":\"Cites engineer Liam Watson (BMI, 2006): Jack's guitar went through two separately miked amps (AKG and Shure dynamics), each on its own track of the 8-track. Kay neck pickup went Whammy then Muff. The author, a touring tech, doubts the Silvertone was used at Toe Rag and suggests a Twin plus studio amps; this is his inference.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Amp is contested: Guitar World and Guitar.com name the Silvertone 1485 (plus a Twin for reverb per Guitar.com); a touring tech's analysis of Watson's notes doubts the Silvertone and points to a Twin and studio amps. fret² charts this in standard tuning; the record was played on the Kay in open A. Our playback has no octave shifter, so the octave-down effect must come from the chart pitch.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"the-white-stripes--seven-nation-army\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"seven-nation-army\",\"part_id\":\"chords\",\"section_ids\":[\"Intro\",\"Verse\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Kay K6533, open A\",\"pickup\":\"neck single-coil\",\"amp\":\"Two amps miked on separate tracks (Liam Watson). Named as Silvertone 1485 into its 6x10 (Guitar World, Guitar.com) with a Fender Twin Reverb (Guitar.com). Whether the Silvertone was at Toe Rag is disputed.\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kay K6533 archtop, neck pickup only, open A\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"DigiTech Whammy (WH-4)\",\"on\":true,\"settingNotes\":\"One octave down for the 'bass' riff.\"},{\"order\":3,\"role\":\"fuzz\",\"name\":\"Electro-Harmonix Big Muff Pi\",\"on\":false},{\"order\":4,\"role\":\"amp\",\"name\":\"Two amps miked at once (Silvertone 1485 and/or Fender Twin Reverb; contested)\",\"on\":true}],\"notes\":\"In these sections the chart doubles the octave riff, so it uses the riff tone. On the record only the one octave-down guitar plays here.\"},\"playback\":{\"family\":\"crunch\",\"gain\":3.5,\"bass\":6.5,\"mid\":5,\"treble\":4,\"presence\":3.5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":1},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The secrets behind Jack White's guitar tone on the White Stripes' Seven Nation Army\",\"url\":\"https://www.guitarworld.com/features/the-secrets-behind-jack-whites-guitar-tone-on-the-white-stripes-seven-nation-army\",\"published\":\"2020-07-09\",\"kind\":\"journalism\",\"note\":\"Kay K6533 archtop, single neck pickup, open A; Whammy one octave down for the 'bass' riff; slide chords that are only mildly overdriven; overdubbed slide solo through a Big Muff placed after the Whammy. Lists a Silvertone 1485 with 6x10 as the amp. Its printed knob values are the magazine's, not used here.\"},{\"title\":\"The gear used by Jack White on The White Stripes' Elephant\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jack-white-on-the-white-stripes-elephant/\",\"published\":\"2023-09-12\",\"kind\":\"journalism\",\"note\":\"Seven Nation Army was recorded on the Kay with the Whammy set an octave down; Big Muff after the Whammy is heard on the song. Says the Silvertone 1485 and a Fender Twin Reverb (for reverb) were the two amps on Elephant.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Amp is contested: Guitar World and Guitar.com name the Silvertone 1485 (plus a Twin for reverb per Guitar.com); a touring tech's analysis of Watson's notes doubts the Silvertone and points to a Twin and studio amps. fret² charts this in standard tuning; the record was played on the Kay in open A. Our playback has no octave shifter, so the octave-down effect must come from the chart pitch.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"the-white-stripes--seven-nation-army\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"seven-nation-army\",\"part_id\":\"chords\",\"section_ids\":[\"Pre-chorus\",\"Chorus\",\"Outro\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Kay K6533, open A, slide chords\",\"pickup\":\"neck single-coil\",\"amp\":\"Two amps miked on separate tracks (Liam Watson). Named as Silvertone 1485 into its 6x10 (Guitar World, Guitar.com) with a Fender Twin Reverb (Guitar.com). Whether the Silvertone was at Toe Rag is disputed.\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kay K6533 archtop, neck pickup only, open A\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"DigiTech Whammy (WH-4)\",\"on\":false,\"settingNotes\":\"One octave down for the 'bass' riff.\"},{\"order\":3,\"role\":\"fuzz\",\"name\":\"Electro-Harmonix Big Muff Pi\",\"on\":false,\"settingNotes\":\"Possibly on for the heaviest choruses; not confirmed.\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Two amps miked at once (Silvertone 1485 and/or Fender Twin Reverb; contested)\",\"on\":true}],\"notes\":\"Guitar World describes the chordal slide part as jangly and only mildly overdriven. Which sections carry Big Muff besides the solo is not sourced.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":4.5,\"mid\":6,\"treble\":6.5,\"presence\":5.5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.62,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The secrets behind Jack White's guitar tone on the White Stripes' Seven Nation Army\",\"url\":\"https://www.guitarworld.com/features/the-secrets-behind-jack-whites-guitar-tone-on-the-white-stripes-seven-nation-army\",\"published\":\"2020-07-09\",\"kind\":\"journalism\",\"note\":\"Kay K6533 archtop, single neck pickup, open A; Whammy one octave down for the 'bass' riff; slide chords that are only mildly overdriven; overdubbed slide solo through a Big Muff placed after the Whammy. Lists a Silvertone 1485 with 6x10 as the amp. Its printed knob values are the magazine's, not used here.\"},{\"title\":\"The gear used by Jack White on The White Stripes' Elephant\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jack-white-on-the-white-stripes-elephant/\",\"published\":\"2023-09-12\",\"kind\":\"journalism\",\"note\":\"Seven Nation Army was recorded on the Kay with the Whammy set an octave down; Big Muff after the Whammy is heard on the song. Says the Silvertone 1485 and a Fender Twin Reverb (for reverb) were the two amps on Elephant.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Guitar.com says the Big Muff 'builds up certain parts' of the song, so the choruses may be fuzzier than this patch. Amp is contested: Guitar World and Guitar.com name the Silvertone 1485 (plus a Twin for reverb per Guitar.com); a touring tech's analysis of Watson's notes doubts the Silvertone and points to a Twin and studio amps. fret² charts this in standard tuning; the record was played on the Kay in open A. Our playback has no octave shifter, so the octave-down effect must come from the chart pitch.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"the-white-stripes--seven-nation-army\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"seven-nation-army\",\"part_id\":\"chords\",\"section_ids\":[\"Slide break\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Kay K6533, open A, slide\",\"pickup\":\"neck single-coil\",\"amp\":\"Two amps miked on separate tracks (Liam Watson). Named as Silvertone 1485 into its 6x10 (Guitar World, Guitar.com) with a Fender Twin Reverb (Guitar.com). Whether the Silvertone was at Toe Rag is disputed.\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Kay K6533 archtop, neck pickup only, open A\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"DigiTech Whammy (WH-4)\",\"on\":true,\"settingNotes\":\"One octave down for the 'bass' riff.\"},{\"order\":3,\"role\":\"fuzz\",\"name\":\"Electro-Harmonix Big Muff Pi\",\"on\":true,\"settingNotes\":\"After the Whammy.\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Two amps miked at once (Silvertone 1485 and/or Fender Twin Reverb; contested)\",\"on\":true}]},\"playback\":{\"family\":\"fuzz\",\"gain\":8,\"bass\":5,\"mid\":6,\"treble\":6,\"presence\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.86,\"status\":\"verified\",\"sources\":[{\"title\":\"The secrets behind Jack White's guitar tone on the White Stripes' Seven Nation Army\",\"url\":\"https://www.guitarworld.com/features/the-secrets-behind-jack-whites-guitar-tone-on-the-white-stripes-seven-nation-army\",\"published\":\"2020-07-09\",\"kind\":\"journalism\",\"note\":\"Kay K6533 archtop, single neck pickup, open A; Whammy one octave down for the 'bass' riff; slide chords that are only mildly overdriven; overdubbed slide solo through a Big Muff placed after the Whammy. Lists a Silvertone 1485 with 6x10 as the amp. Its printed knob values are the magazine's, not used here.\"},{\"title\":\"The gear used by Jack White on The White Stripes' Elephant\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-by-jack-white-on-the-white-stripes-elephant/\",\"published\":\"2023-09-12\",\"kind\":\"journalism\",\"note\":\"Seven Nation Army was recorded on the Kay with the Whammy set an octave down; Big Muff after the Whammy is heard on the song. Says the Silvertone 1485 and a Fender Twin Reverb (for reverb) were the two amps on Elephant.\"},{\"title\":\"Can't ignore the Elephant in the control room (Super 8, episode 3)\",\"url\":\"https://www.newcutstudios.co.uk/cant-ignore-the-elephant-in-the-control-room\",\"kind\":\"tech-notes\",\"note\":\"Cites engineer Liam Watson (BMI, 2006): Jack's guitar went through two separately miked amps (AKG and Shure dynamics), each on its own track of the 8-track. Kay neck pickup went Whammy then Muff. The author, a touring tech, doubts the Silvertone was used at Toe Rag and suggests a Twin plus studio amps; this is his inference.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Amp is contested: Guitar World and Guitar.com name the Silvertone 1485 (plus a Twin for reverb per Guitar.com); a touring tech's analysis of Watson's notes doubts the Silvertone and points to a Twin and studio amps. fret² charts this in standard tuning; the record was played on the Kay in open A. Our playback has no octave shifter, so the octave-down effect must come from the chart pitch.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"the-white-stripes--seven-nation-army\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"enter-sandman\",\"part_id\":\"dist\",\"section_ids\":[\"Clean intro\",\"Main riff\",\"Verse\",\"Chorus\",\"Solo\",\"Outro\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"ESP MX-220/MX-250 Explorer-style (white Explorer copy most cited)\",\"pickup\":\"EMG active humbucker (bridge)\",\"volume\":null,\"amp\":\"Mesa/Boogie Mark IIC++ as the base, blended with Bob Rock's Jose-modded Marshall for upper mids\",\"cab\":\"Mostly Marshall 1960 4x12 with Vintage 30s, nine to eleven cabs in a curtained tent\",\"mic\":\"Close mics plus distant mics for room and sustain (models not named)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"ESP MX-series Explorer-style, EMG pickups\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Mesa/Boogie Mark IIC++\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Jose Arredondo-modded Marshall (Bob Rock's), blended\",\"on\":true},{\"order\":4,\"role\":\"other\",\"name\":\"Aphex EQF-2 EQ x2 in the loop\",\"on\":true,\"settingNotes\":\"Notch around 1.2 kHz per Guitar.com.\"},{\"order\":5,\"role\":\"comp\",\"name\":\"Aphex CX-1 compressor in the loop\",\"on\":true},{\"order\":6,\"role\":\"cab\",\"name\":\"Marshall 1960 4x12s, Celestion Vintage 30 (9 to 11 cabs, tented)\",\"on\":true},{\"order\":7,\"role\":\"mic\",\"name\":\"Close mics plus distant room mics\",\"on\":true}],\"notes\":\"Claim confidence: Mesa Mark II-family base 0.92; Jose Marshall blend 0.85; ESP Explorer-style with EMGs 0.85; Aphex EQ/comp loop 0.65 (one source); cab count and tent 0.85 (Staub). Three guitar tracks L/C/R. Dry, no reverb; guitars left off the mix bus compressor.\"},\"playback\":{\"family\":\"high-gain\",\"gain\":7.5,\"bass\":6,\"mid\":4.5,\"treble\":6.5,\"presence\":6,\"tightness\":7,\"compression\":1,\"chorus\":0,\"delay\":0,\"reverb\":1,\"loFi\":0},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"Classic Tracks: Metallica's \\\"Enter Sandman\\\"\",\"url\":\"https://www.mixonline.com/recording/classic-tracks-metallicas-enter-sandman-366232\",\"kind\":\"interview\",\"note\":\"Engineer Randy Staub: Hetfield's base was a Mesa/Boogie head with other amps (possibly an old Marshall) filling in, generally scooped, into nine to eleven cabinets tented in a small curtained room, with distant mics for length on palm mutes. Hammett played through Marshall amps with Mesa heads. Rock left the guitars off the bus compressor at mix.\"},{\"title\":\"Producer Bob Rock looks back on recording Metallica's Black Album\",\"url\":\"https://reverb.com/news/producer-bob-rock-looks-back-on-recording-metallicas-black-album\",\"kind\":\"interview\",\"note\":\"Rock: three guitar tracks left, right and middle as one wall; Hetfield's base was the Boogie Mark II, with Rock's Jose Arredondo-modded Marshall added for midrange; band recorded dry. Hetfield on ESP Explorer-style guitars; Hammett on an ESP Strat-style and an '89 Les Paul, Boogie plus Bradshaw preamp for lows and mids, Marshalls for highs; EMG pickups.\"},{\"title\":\"The gear used on Metallica's Black Album\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-on-metallicas-black-album/\",\"kind\":\"journalism\",\"note\":\"Hetfield: ESP MX-series Explorer-style guitars with EMGs, Mesa Mark IIC++ blended with Bob Rock's Jose-modded Marshall, Aphex EQs cutting around 1.2 kHz and an Aphex compressor in the loop, mostly Marshall 1960 4x12s with Vintage 30s. Hammett: IIC++ with a Bradshaw preamp into a VHT power amp, plus a Marshall.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Staub calls the tone generally scooped; Rock says he added midrange the band had avoided. Our mid 4.5 splits the difference. In the intro the distorted guitar swells in under the clean figure, which this patch does not model. Who played each of the three layers is not settled.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"metallica--enter-sandman\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"enter-sandman\",\"part_id\":\"clean\",\"section_ids\":[\"Clean intro\",\"Main riff\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":null,\"pickup\":null,\"amp\":\"Clean amp; Hammett names a '61 Strat into a blackface Fender Deluxe as his clean sound on this album, not tied to this song\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Clean guitar (unconfirmed for this song)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Wah\",\"on\":false,\"settingNotes\":\"Hammett's wah is sourced for his lead, not for the intro figure.\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Clean Fender-style amp\",\"on\":true}],\"notes\":\"Claim confidence: clean amp platform on the intro 0.75 (by ear plus album clean-rig source); specific guitar and amp on this figure 0.4.\"},\"playback\":{\"family\":\"clean\",\"gain\":2.5,\"bass\":4.5,\"mid\":5,\"treble\":6.5,\"presence\":5,\"compression\":2,\"chorus\":0,\"delay\":1,\"reverb\":1,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Metallica's James Hetfield and Kirk Hammett reveal the guitar secrets behind 16 of the band's best songs\",\"url\":\"https://www.guitarworld.com/magazine/prime-cuts-metallicas-james-hetfield-and-kirk-hammett-critique-key-songs-band-s-harsh-noble-history\",\"published\":\"2020-08-03\",\"kind\":\"interview\",\"note\":\"Hammett on Enter Sandman: his ESP with a wah, Boogies and modified Marshalls blended, maybe a clean old Fender and an old Vox in the blend. Elsewhere in the same piece (Don't Tread on Me) he names a '61 Strat and a blackface Deluxe as his clean sound on this album.\"},{\"title\":\"Producer Bob Rock looks back on recording Metallica's Black Album\",\"url\":\"https://reverb.com/news/producer-bob-rock-looks-back-on-recording-metallicas-black-album\",\"kind\":\"interview\",\"note\":\"Rock: three guitar tracks left, right and middle as one wall; Hetfield's base was the Boogie Mark II, with Rock's Jose Arredondo-modded Marshall added for midrange; band recorded dry. Hetfield on ESP Explorer-style guitars; Hammett on an ESP Strat-style and an '89 Les Paul, Boogie plus Bradshaw preamp for lows and mids, Marshalls for highs; EMG pickups.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"No source names the guitar, amp or effect on the clean intro figure. The band recorded dry, so reverb is kept low.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"metallica--enter-sandman\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"enter-sandman\",\"part_id\":\"clean\",\"section_ids\":[\"Verse\",\"Chorus\",\"Outro\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"ESP MX-220/MX-250 Explorer-style (white Explorer copy most cited)\",\"pickup\":\"EMG active humbucker (bridge)\",\"volume\":null,\"amp\":\"Mesa/Boogie Mark IIC++ as the base, blended with Bob Rock's Jose-modded Marshall for upper mids\",\"cab\":\"Mostly Marshall 1960 4x12 with Vintage 30s, nine to eleven cabs in a curtained tent\",\"mic\":\"Close mics plus distant mics for room and sustain (models not named)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"ESP MX-series Explorer-style, EMG pickups\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Mesa/Boogie Mark IIC++\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Jose Arredondo-modded Marshall (Bob Rock's), blended\",\"on\":true},{\"order\":4,\"role\":\"other\",\"name\":\"Aphex EQF-2 EQ x2 in the loop\",\"on\":true,\"settingNotes\":\"Notch around 1.2 kHz per Guitar.com.\"},{\"order\":5,\"role\":\"comp\",\"name\":\"Aphex CX-1 compressor in the loop\",\"on\":true},{\"order\":6,\"role\":\"cab\",\"name\":\"Marshall 1960 4x12s, Celestion Vintage 30 (9 to 11 cabs, tented)\",\"on\":true},{\"order\":7,\"role\":\"mic\",\"name\":\"Close mics plus distant room mics\",\"on\":true}],\"notes\":\"Chart doubles the main riff here. On the record these sections are the distorted wall (three guitar tracks per Rock), so we use the rhythm rig rather than a clean patch.\"},\"playback\":{\"family\":\"high-gain\",\"gain\":7,\"bass\":5.5,\"mid\":4.5,\"treble\":6.5,\"presence\":6,\"tightness\":7,\"compression\":1,\"chorus\":0,\"delay\":0,\"reverb\":1,\"loFi\":0},\"confidence\":0.55,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Producer Bob Rock looks back on recording Metallica's Black Album\",\"url\":\"https://reverb.com/news/producer-bob-rock-looks-back-on-recording-metallicas-black-album\",\"kind\":\"interview\",\"note\":\"Rock: three guitar tracks left, right and middle as one wall; Hetfield's base was the Boogie Mark II, with Rock's Jose Arredondo-modded Marshall added for midrange; band recorded dry. Hetfield on ESP Explorer-style guitars; Hammett on an ESP Strat-style and an '89 Les Paul, Boogie plus Bradshaw preamp for lows and mids, Marshalls for highs; EMG pickups.\"},{\"title\":\"Classic Tracks: Metallica's \\\"Enter Sandman\\\"\",\"url\":\"https://www.mixonline.com/recording/classic-tracks-metallicas-enter-sandman-366232\",\"kind\":\"interview\",\"note\":\"Engineer Randy Staub: Hetfield's base was a Mesa/Boogie head with other amps (possibly an old Marshall) filling in, generally scooped, into nine to eleven cabinets tented in a small curtained room, with distant mics for length on palm mutes. Hammett played through Marshall amps with Mesa heads. Rock left the guitars off the bus compressor at mix.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"fret² names this track Clean Guitar with tone clean. Whether any clean layer continues under the verses is judged by ear, not sourced, so this is not filed as a correction.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"metallica--enter-sandman\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"enter-sandman\",\"part_id\":\"clean\",\"section_ids\":[\"Solo\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Kirk Hammett's ESP (Strat-style per Reverb; which ESP is not named for this song)\",\"pickup\":\"EMG\",\"amp\":\"Blend of Mesa/Boogie heads and modified Marshalls, possibly a clean old Fender and an old Vox; Bradshaw preamp into VHT power amp is album-level for his leads\",\"cab\":\"Marshall cabinets\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"ESP (Hammett)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Wah pedal\",\"on\":true,\"settingNotes\":\"Model not named for this song.\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Mesa/Boogie (IIC++)\",\"on\":true},{\"order\":4,\"role\":\"amp\",\"name\":\"Modified Marshall\",\"on\":true},{\"order\":5,\"role\":\"amp\",\"name\":\"Clean old Fender / old Vox in the blend (Hammett 'thinks')\",\"on\":true},{\"order\":6,\"role\":\"cab\",\"name\":\"Marshall 4x12\",\"on\":true}],\"notes\":\"Claim confidence: ESP plus wah plus Boogie/Marshall blend on this solo 0.88 (Hammett, song-specific; Staub agrees on Mesa heads through Marshalls); Fender/Vox in the blend 0.6 (Hammett hedges).\"},\"playback\":{\"family\":\"high-gain\",\"gain\":7,\"bass\":4.5,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":6,\"compression\":2,\"chorus\":0,\"delay\":1.5,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.86,\"status\":\"verified\",\"sources\":[{\"title\":\"Metallica's James Hetfield and Kirk Hammett reveal the guitar secrets behind 16 of the band's best songs\",\"url\":\"https://www.guitarworld.com/magazine/prime-cuts-metallicas-james-hetfield-and-kirk-hammett-critique-key-songs-band-s-harsh-noble-history\",\"published\":\"2020-08-03\",\"kind\":\"interview\",\"note\":\"Hammett on Enter Sandman: his ESP with a wah, Boogies and modified Marshalls blended, maybe a clean old Fender and an old Vox in the blend. Elsewhere in the same piece (Don't Tread on Me) he names a '61 Strat and a blackface Deluxe as his clean sound on this album.\"},{\"title\":\"Classic Tracks: Metallica's \\\"Enter Sandman\\\"\",\"url\":\"https://www.mixonline.com/recording/classic-tracks-metallicas-enter-sandman-366232\",\"kind\":\"interview\",\"note\":\"Engineer Randy Staub: Hetfield's base was a Mesa/Boogie head with other amps (possibly an old Marshall) filling in, generally scooped, into nine to eleven cabinets tented in a small curtained room, with distant mics for length on palm mutes. Hammett played through Marshall amps with Mesa heads. Rock left the guitars off the bus compressor at mix.\"},{\"title\":\"The gear used on Metallica's Black Album\",\"url\":\"https://guitar.com/features/artist-rigs/the-gear-used-on-metallicas-black-album/\",\"kind\":\"journalism\",\"note\":\"Hetfield: ESP MX-series Explorer-style guitars with EMGs, Mesa Mark IIC++ blended with Bob Rock's Jose-modded Marshall, Aphex EQs cutting around 1.2 kHz and an Aphex compressor in the loop, mostly Marshall 1960 4x12s with Vintage 30s. Hammett: IIC++ with a Bradshaw preamp into a VHT power amp, plus a Marshall.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"The playback patch has no wah control; the wah sweep is shown in the rig only. Wah model, ESP model and exact amp blend are not stated.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"metallica--enter-sandman\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"wonderwall\",\"part_id\":\"gtr\",\"section_ids\":[\"*\"],\"tuning_link\":\"STD\",\"rig\":{\"guitar\":\"Noel Gallagher's Takamine acoustic (the Knebworth / MTV Unplugged guitar); model not confirmed by a primary source\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Takamine acoustic, capo 2\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"Three overdubbed acoustic parts plus the click-track guide\",\"on\":true}],\"notes\":\"Claim confidence: Takamine on this song 0.78 (Noel's own words, reported once by BBC and recapped by Guitar World); three stacked acoustic overdubs 0.9 (Owen Morris, Sound on Sound); recording chain (mic, DI, compression) unknown, left null. Our high compression is a by-ear choice for the dense strum.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":1.5,\"bass\":4.5,\"mid\":5.5,\"treble\":6.5,\"presence\":5.5,\"compression\":6,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.78,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Noel Gallagher gave me his Oasis Wonderwall guitar\",\"url\":\"https://www.bbc.com/news/articles/cy0n57gg7k1o\",\"published\":\"2025-06-14\",\"kind\":\"interview\",\"note\":\"Engineer Nick Brine was given Noel's Takamine acoustic (the Knebworth and MTV Unplugged guitar); Noel told him it was the one he played Wonderwall on. Model is not named.\"},{\"title\":\"How an Oasis engineer ended up with the Wonderwall acoustic\",\"url\":\"https://www.guitarworld.com/artists/bands/how-the-oasis-engineer-got-the-wonderwall-guitar\",\"published\":\"2025-06-16\",\"kind\":\"journalism\",\"note\":\"Recaps the BBC interview: the Takamine used at Knebworth and on MTV Unplugged was also used to track Wonderwall. Not independent of the BBC piece.\"},{\"title\":\"Classic Tracks: Oasis 'Wonderwall'\",\"url\":\"https://www.soundonsound.com/techniques/classic-tracks-oasis-wonderwall\",\"kind\":\"interview\",\"note\":\"Owen Morris: recorded at Rockfield in one day; Noel cut an acoustic and guide vocal to a click, then after drums and bass overdubbed three acoustic guitar parts. Bonehead played root notes on Mellotron cello. No acoustic mic or compressor is named.\"},{\"title\":\"fret² starting point\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts\",\"kind\":\"our-setting\",\"note\":\"Playback knob values are our own starting point for the fret² engine, written from the research above. Not a quoted or official setting.\"}],\"disagreements\":\"Fan gear sites name the Takamine model as an FP-460SC; no interview confirms the model, so it is left out. Whether the guitar was miked, DI'd or both is not documented.\",\"scout_run\":\"toneB-2026-11-30T21:04Z\",\"song_key\":\"oasis--wonderwall\"}\n";
/** Tab Scout tone file, 1 Dec 2026. Come As You Are is applied; other rows load only when the song and part exist. */
var TONE_BATCH_C_NDJSON = "{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"born-to-be-wild\",\"song_key\":\"steppenwolf--born-to-be-wild\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Fender Esquire (Monarch)\",\"pickup\":\"bridge single-coil (Esquire's only pickup)\",\"volume\":null,\"amp\":\"Contested: Fender Concert, brown Tolex, 4x10, all controls on 10 (Monarch) vs Fender Dual Showman turned to 10 (engineer Podolor, band-level)\",\"cab\":\"Concert's own 4x10 if the Concert; otherwise unknown\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Esquire\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"'Distorto' fuzz (Monarch's only pedal then)\",\"on\":false,\"settingNotes\":\"Owned at the time; not stated on this record. Monarch credits the distortion to the cranked amp\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Concert 4x10, everything on 10 (contested vs Dual Showman)\",\"on\":true}],\"notes\":\"Claim confidence: Esquire on this record, 0.88 (Monarch via GW 2025, GP 2024); dimed amp distorted enough that the engineers objected, 0.85 (Monarch); Fender Concert, 0.65 (Monarch only, vs Podolor naming Dual Showmans for the band); Distorto on this track, 0.25. Character: raw, loud cranked-Fender breakup with a bright Esquire bite that sits with the distorted Lowry organ, not a modern high-gain sound. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":4.5,\"compression\":3.5,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.72,\"status\":\"contested\",\"sources\":[{\"title\":\"Michael Monarch interview: 'What led to the end of my time with Steppenwolf?' (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/michael-monarch-playtime\",\"published\":\"2025-05-29\",\"kind\":\"interview\",\"note\":\"Monarch: recorded at American Recorders, LA; Fender Esquire into a brown-Tolex Fender Concert amp (4x10, no reverb) with everything on 10. Engineers Richie Podolor and Bill Cooper asked him to turn down because it was too distorted; he didn't, and they decided it blended with the organ. Separately says his one pedal back then was a 'Distorto' fuzz, not tied to this song.\"},{\"title\":\"How Michael Monarch recorded the solo that defined Steppenwolf's career (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/steppenwolf-guitarist-that-defined-the-bands-career\",\"published\":\"2025-05-27\",\"kind\":\"interview\",\"note\":\"Same Andrew Daly interview, repeated: Esquire into Fender Concert, all controls on 10. Not an independent second source.\"},{\"title\":\"Classic Tracks: Steppenwolf's 'Born to Be Wild' (Mix)\",\"url\":\"https://www.mixonline.com/recording/classic-tracks/classic-tracks-steppenwolfs-born-be-wild-365997\",\"published\":\"2024-05-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Richie Podolor: the band had Fender Dual Showman amps turned up to 10. The organ was a Lowry with a cracked speaker, not a B3. Bassist Rushton Moreve played loud, and the engineers put the bass through a fuzz box with the fuzz knob turned down, for blend more than effect. The guitarists, especially Monarch, played loud.\"},{\"title\":\"The story behind the Steppenwolf hit 'Born to Be Wild' (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/behind-born-to-be-wild\",\"published\":\"2024-10-10\",\"kind\":\"journalism\",\"note\":\"Monarch has said he played a Fender Esquire on Steppenwolf's debut album, which includes this song.\"}],\"disagreements\":\"Amp: Fender Concert (Monarch) vs Fender Dual Showman (Podolor, about the band generally). Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"born-to-be-wild\",\"song_key\":\"steppenwolf--born-to-be-wild\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Fender Esquire (Monarch)\",\"pickup\":\"bridge single-coil (Esquire's only pickup)\",\"volume\":null,\"amp\":\"Contested: Fender Concert, brown Tolex, 4x10, all controls on 10 (Monarch) vs Fender Dual Showman turned to 10 (engineer Podolor, band-level)\",\"cab\":\"Concert's own 4x10 if the Concert; otherwise unknown\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Esquire\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"'Distorto' fuzz (Monarch's only pedal then)\",\"on\":false,\"settingNotes\":\"Owned at the time; not stated on this record. Monarch credits the distortion to the cranked amp\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Concert 4x10, everything on 10 (contested vs Dual Showman)\",\"on\":true}],\"notes\":\"Claim confidence: same rig as the riff, 0.7 (GW frames the Concert-on-10 account around the solo); overdub vs live solo undocumented. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":5,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":4.5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.68,\"status\":\"contested\",\"sources\":[{\"title\":\"How Michael Monarch recorded the solo that defined Steppenwolf's career (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/steppenwolf-guitarist-that-defined-the-bands-career\",\"published\":\"2025-05-27\",\"kind\":\"interview\",\"note\":\"Same Andrew Daly interview, repeated: Esquire into Fender Concert, all controls on 10. Not an independent second source.\"},{\"title\":\"Michael Monarch interview: 'What led to the end of my time with Steppenwolf?' (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/michael-monarch-playtime\",\"published\":\"2025-05-29\",\"kind\":\"interview\",\"note\":\"Monarch: recorded at American Recorders, LA; Fender Esquire into a brown-Tolex Fender Concert amp (4x10, no reverb) with everything on 10. Engineers Richie Podolor and Bill Cooper asked him to turn down because it was too distorted; he didn't, and they decided it blended with the organ. Separately says his one pedal back then was a 'Distorto' fuzz, not tied to this song.\"},{\"title\":\"Classic Tracks: Steppenwolf's 'Born to Be Wild' (Mix)\",\"url\":\"https://www.mixonline.com/recording/classic-tracks/classic-tracks-steppenwolfs-born-be-wild-365997\",\"published\":\"2024-05-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Richie Podolor: the band had Fender Dual Showman amps turned up to 10. The organ was a Lowry with a cracked speaker, not a B3. Bassist Rushton Moreve played loud, and the engineers put the bass through a fuzz box with the fuzz knob turned down, for blend more than effect. The guitarists, especially Monarch, played loud.\"}],\"disagreements\":\"Same amp dispute. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"born-to-be-wild\",\"song_key\":\"steppenwolf--born-to-be-wild\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"bass\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Dual Showman per Podolor's band-level remark (0.5)\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"other\",\"name\":\"Bass (model undocumented), Rushton Moreve\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"Fuzz box added by the engineers, fuzz knob turned down\",\"on\":true,\"settingNotes\":\"Run through the box mostly for its coloration and blend, not obvious fuzz (Podolor)\"}],\"notes\":\"Claim confidence: bass through a backed-off fuzz box for blend, 0.8 (Podolor, first-hand, one source); loud bass playing, 0.8. Bass model unknown. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":3,\"bass\":7,\"mid\":5.5,\"treble\":4.5,\"presence\":4,\"tightness\":5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":0.5,\"loFi\":0},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tracks: Steppenwolf's 'Born to Be Wild' (Mix)\",\"url\":\"https://www.mixonline.com/recording/classic-tracks/classic-tracks-steppenwolfs-born-be-wild-365997\",\"published\":\"2024-05-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Richie Podolor: the band had Fender Dual Showman amps turned up to 10. The organ was a Lowry with a cracked speaker, not a B3. Bassist Rushton Moreve played loud, and the engineers put the bass through a fuzz box with the fuzz knob turned down, for blend more than effect. The guitarists, especially Monarch, played loud.\"}],\"disagreements\":\"Single source. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"born-to-be-wild\",\"song_key\":\"steppenwolf--born-to-be-wild\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"rhythm\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Podolor speaks of 'the guitarists' in the plural (John Kay also played guitar in the band), but no source found names a second guitar's gear or confirms a second guitar on this track. Kept as a placeholder at low confidence; drop it if the chart has one guitar. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":5,\"mid\":6,\"treble\":6,\"presence\":5.5,\"tightness\":4.5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.3,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tracks: Steppenwolf's 'Born to Be Wild' (Mix)\",\"url\":\"https://www.mixonline.com/recording/classic-tracks/classic-tracks-steppenwolfs-born-be-wild-365997\",\"published\":\"2024-05-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Richie Podolor: the band had Fender Dual Showman amps turned up to 10. The organ was a Lowry with a cracked speaker, not a B3. Bassist Rushton Moreve played loud, and the engineers put the bass through a fuzz box with the fuzz knob turned down, for blend more than effect. The guitarists, especially Monarch, played loud.\"}],\"disagreements\":\"Whether a second guitar is on the record at all.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"heart-full-of-soul\",\"song_key\":\"the-yardbirds--heart-full-of-soul\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"1954 Fender Esquire, blonde\",\"pickup\":\"bridge single-coil (only pickup)\",\"volume\":null,\"amp\":\"Vox AC30 (era-level: Beck says he used AC30s in the studio with the Yardbirds)\",\"cab\":\"AC30 2x12 (era-level)\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"1954 Fender Esquire\",\"on\":true,\"settingNotes\":\"Open D string droning under the riff; microtonal bends on higher strings\"},{\"order\":2,\"role\":\"fuzz\",\"name\":\"Sola Sound Tone Bender (MkI)\",\"on\":true,\"settingNotes\":\"Contested: McCarty recalls a borrowed Roger Mayer prototype built for Jimmy Page\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Vox AC30\",\"on\":true}],\"notes\":\"Claim confidence: Esquire + fuzz on this hook replacing the sitar, 0.9 (GP 2023; Beck quote and books via Wikipedia); Sola Sound Tone Bender specifically, 0.8 (GP, di Perna) vs Mayer prototype (McCarty); Vox AC30 on this session, 0.65 (era-level). Character: thin, buzzy, nasal early fuzz with heavy bends, imitating a sitar, over a droning D. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"fuzz\",\"gain\":7,\"bass\":4,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":1},\"confidence\":0.85,\"status\":\"verified\",\"sources\":[{\"title\":\"Jeff Beck's Top Five Psychedelic Rock Tracks (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/jeff-beck-yardbirds-psychedelic-rock\",\"published\":\"2023-04-11\",\"kind\":\"journalism\",\"note\":\"Heart Full of Soul (Beck's first Yardbirds session, April 1965): Beck emulated a sitar with his Fender Esquire through a Sola Sound Tone Bender, with the open D string droning under the fuzz riff.\"},{\"title\":\"Heart Full of Soul (Wikipedia; cites di Perna 2012, Power, Lavezzoli 2006)\",\"url\":\"https://en.wikipedia.org/wiki/Heart_Full_of_Soul\",\"kind\":\"journalism\",\"note\":\"Sitar attempt on 13 April 1965 at Advision was dropped; Beck quote: he played the figure with his 'Toneblender' fuzz, one take; tabla kept. Completed 20 April at Advision with his own Sola Sound Tone Bender and microtonal string bends. McCarty instead recalls Beck borrowing Page's Roger Mayer prototype fuzz. Unclear whether rhythm guitarist Chris Dreja plays on it. Used as a lead; claims trace to the cited books.\"},{\"title\":\"Jeff Beck's guitar gear: a guide through the ages and stages (Guitar World)\",\"url\":\"https://www.guitarworld.com/features/jeff-becks-guitar-gear-a-guide-through-the-ages-and-stages\",\"published\":\"2020-02-13\",\"kind\":\"journalism\",\"note\":\"Yardbirds era: blonde '54 Fender Esquire; Beck has said he used Vox AC30s in the studio with the Yardbirds; Tone Bender MkI a key part of the sound. Era-level, not per song.\"}],\"disagreements\":\"Verified covers Esquire + fuzz only. Which fuzz unit (own Tone Bender vs Page's Mayer prototype), and the amp, are unconfirmed. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"heart-full-of-soul\",\"song_key\":\"the-yardbirds--heart-full-of-soul\",\"scout_run\":\"toneB-2026-12-01T00:00Z\",\"tuning_link\":null,\"part_id\":\"rhythm\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Sources say it is unclear whether rhythm guitarist Chris Dreja plays on the record. Placeholder at low confidence; drop it if the chart has one guitar. part_id provisional.\"},\"playback\":{\"family\":\"clean\",\"gain\":3.5,\"bass\":5,\"mid\":5.5,\"treble\":6,\"presence\":5,\"tightness\":5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.25,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Heart Full of Soul (Wikipedia; cites di Perna 2012, Power, Lavezzoli 2006)\",\"url\":\"https://en.wikipedia.org/wiki/Heart_Full_of_Soul\",\"kind\":\"journalism\",\"note\":\"Sitar attempt on 13 April 1965 at Advision was dropped; Beck quote: he played the figure with his 'Toneblender' fuzz, one take; tabla kept. Completed 20 April at Advision with his own Sola Sound Tone Bender and microtonal string bends. McCarty instead recalls Beck borrowing Page's Roger Mayer prototype fuzz. Unclear whether rhythm guitarist Chris Dreja plays on it. Used as a lead; claims trace to the cited books.\"}],\"disagreements\":\"Whether Dreja is on the track.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"icky-thump\",\"song_key\":\"the-white-stripes--icky-thump\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-main\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Unconfirmed for this track: red Airline is the band's staple (0.6); '69 and '54 Telecasters also on the album\",\"pickup\":null,\"volume\":null,\"amp\":\"Fender Twin Reverb + Silvertone, both at once, captured in stereo\",\"cab\":\"Twin's own 2x12; Silvertone's own cab\",\"mic\":\"Royer and AEA ribbon mics close on the two amps, plus Neumann U67 room pair\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Airline (likely)\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"EHX Big Muff\",\"on\":true,\"settingNotes\":\"His staple White Stripes fuzz (GP 2010); not named for this track (0.6)\"},{\"order\":3,\"role\":\"other\",\"name\":\"DigiTech Whammy (octave)\",\"on\":true,\"settingNotes\":\"Album-level for octaves (MR 2007); on the main riff, 0.55, unconfirmed\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Fender Twin Reverb (blackface/silverface)\",\"on\":true},{\"order\":5,\"role\":\"amp\",\"name\":\"100W Silvertone\",\"on\":true}],\"notes\":\"Claim confidence: stereo Twin + Silvertone submix on the title track's main guitar, 0.9 (Chiccarelli, first-hand); ribbon mics on the amps, 0.88; guitar model on this track, 0.5; Big Muff/Whammy on the main riff, 0.55. Character: huge, raw fuzz in stereo with loud room sound, tape-saturated. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"fuzz\",\"gain\":8,\"bass\":6,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":4,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":1},\"confidence\":0.75,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Recording & Mixing the White Stripes (AudioTechnology, Paul Tingen)\",\"url\":\"https://www.audiotechnology.com/features/recording-mixing-the-white-stripes\",\"published\":\"2007-10-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Joe Chiccarelli on the title track, recorded at Blackbird Studio D: the main guitar is a stereo submix of Jack's Fender Twin and Silvertone amps plus room mics, with a Royer and an AEA ribbon on the two amps and Neumann U67s for the room. Two guitar overdubs, also in stereo. The guitar solo is mono, using a Zvex Woolly Mammoth and a whammy pedal. Tape recorded hot for edge and compression.\"},{\"title\":\"Secrets Of The Mix Engineers: Joe Chiccarelli (Sound On Sound)\",\"url\":\"https://www.soundonsound.com/techniques/secrets-mix-engineers-joe-chiccarelli\",\"published\":\"2007-10\",\"kind\":\"tech-notes\",\"note\":\"Same Tingen interview in a second outlet (not independent): Studer 16-track, recorded hot; the instrumental section of the title track was written later and spliced in.\"},{\"title\":\"Jack White 2007 Total Guitar interview on Icky Thump (MusicRadar)\",\"url\":\"https://www.musicradar.com/news/jack-white-the-white-stripes-interview-2007\",\"published\":\"2024-04-15\",\"kind\":\"interview\",\"note\":\"Album-level: red Airline and a Kay hollowbody (slide, open A or E), everything else in standard; a '69 Telecaster (Bigsby) and a studio '54 Tele; DigiTech Whammy or EHX POG for octaves. Amps: 100W Silvertone with a 100W blackface Fender Twin Reverb, plus a silverface Twin this time.\"},{\"title\":\"Jack White On The Sounds That Drive The White Stripes... (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/jack-white-on-the-sounds-that-drive-the-white-stripes-raconteurs-and-dead-weather\",\"published\":\"2010-09-09\",\"kind\":\"interview\",\"note\":\"Airline run through a vintage Silvertone and a Fender Twin at the same time. All he used in the White Stripes for seven years was an EHX Big Muff and a DigiTech Whammy; he likes working the Whammy from the low octave.\"}],\"disagreements\":\"Amps and mics are documented for this track; guitar and pedals only at album level. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"icky-thump\",\"song_key\":\"the-white-stripes--icky-thump\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-solo\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Fender Twin / Silvertone (album rig; solo track is mono)\",\"cab\":null,\"mic\":\"Ribbon on amp (album practice)\",\"chain\":[{\"order\":1,\"role\":\"fuzz\",\"name\":\"Zvex Woolly Mammoth\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"Whammy pedal (pitch sweeps)\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Twin/Silvertone\",\"on\":true}],\"notes\":\"Claim confidence: Woolly Mammoth + whammy on the solo, 0.82 (Chiccarelli, first-hand, one interview published twice); mono track, 0.85. Guitar unknown. part_id provisional.\"},\"playback\":{\"family\":\"fuzz\",\"gain\":9,\"bass\":6.5,\"mid\":5,\"treble\":6,\"presence\":6,\"tightness\":3.5,\"compression\":6,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":1.5},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Recording & Mixing the White Stripes (AudioTechnology, Paul Tingen)\",\"url\":\"https://www.audiotechnology.com/features/recording-mixing-the-white-stripes\",\"published\":\"2007-10-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Joe Chiccarelli on the title track, recorded at Blackbird Studio D: the main guitar is a stereo submix of Jack's Fender Twin and Silvertone amps plus room mics, with a Royer and an AEA ribbon on the two amps and Neumann U67s for the room. Two guitar overdubs, also in stereo. The guitar solo is mono, using a Zvex Woolly Mammoth and a whammy pedal. Tape recorded hot for edge and compression.\"},{\"title\":\"Secrets Of The Mix Engineers: Joe Chiccarelli (Sound On Sound)\",\"url\":\"https://www.soundonsound.com/techniques/secrets-mix-engineers-joe-chiccarelli\",\"published\":\"2007-10\",\"kind\":\"tech-notes\",\"note\":\"Same Tingen interview in a second outlet (not independent): Studer 16-track, recorded hot; the instrumental section of the title track was written later and spliced in.\"}],\"disagreements\":\"The same Chiccarelli interview appears in two outlets, so it counts as one source and can't be verified. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"icky-thump\",\"song_key\":\"the-white-stripes--icky-thump\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-overdub\",\"section_ids\":[\"Riff\",\"Chorus\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Twin + Silvertone, stereo, 'for the same reasons as the main guitar'\",\"cab\":null,\"mic\":\"Ribbons + room\",\"chain\":[],\"notes\":\"Chiccarelli lists two guitar overdubs (the second also stereo), not described further. Which sections they cover is our guess; check against the recording. part_id provisional.\"},\"playback\":{\"family\":\"fuzz\",\"gain\":7.5,\"bass\":5.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":4,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":1},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Recording & Mixing the White Stripes (AudioTechnology, Paul Tingen)\",\"url\":\"https://www.audiotechnology.com/features/recording-mixing-the-white-stripes\",\"published\":\"2007-10-24\",\"kind\":\"tech-notes\",\"note\":\"Engineer Joe Chiccarelli on the title track, recorded at Blackbird Studio D: the main guitar is a stereo submix of Jack's Fender Twin and Silvertone amps plus room mics, with a Royer and an AEA ribbon on the two amps and Neumann U67s for the room. Two guitar overdubs, also in stereo. The guitar solo is mono, using a Zvex Woolly Mammoth and a whammy pedal. Tape recorded hot for edge and compression.\"}],\"disagreements\":\"Sections are unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"jailbreak\",\"song_key\":\"thin-lizzy--jailbreak\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-robertson\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\"],\"rig\":{\"guitar\":\"Contested: '73 Les Paul Deluxe with PAFs (MusicRadar) vs black '73 Les Paul Custom (VG, Robertson quote, album-level)\",\"pickup\":\"humbucker (PAF if Deluxe)\",\"volume\":null,\"amp\":\"Marshall 100W stack (Who's Hiwatt 4x12s possibly used at Ramport)\",\"cab\":\"Marshall 4x12 (or Hiwatt 4x12, per Alcock 'may have')\",\"mic\":\"Neumann U67\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Les Paul ('73)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Marshall\",\"on\":true}],\"notes\":\"Claim confidence: Les Paul + Marshall, 0.88 (Gorham in VG, MusicRadar); U67 on the stacks, 0.7 ('as I recall', Alcock); Robertson plays the low-three-string riff, 0.85; Deluxe vs Custom, 0.5. Character: thick mid-gain Les Paul/Marshall roar, not high-gain. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":6,\"mid\":7,\"treble\":5.5,\"presence\":5.5,\"tightness\":5.5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.78,\"status\":\"contested\",\"sources\":[{\"title\":\"Scott Gorham and Brian Robertson tell the story of Thin Lizzy's Jailbreak (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/thin-lizzy-jailbreak-\",\"published\":\"2022-06-01\",\"kind\":\"interview\",\"note\":\"Robertson played the riff on the bottom three strings while Gorham played more of the rhythm. Robertson overdubbed the lead licks and wah motifs, cutting six takes and comping. Gear per the article: Robertson's '73 Les Paul Deluxe with vintage PAFs he fitted himself, Gorham's mini-humbucker Deluxe, Marshall amps, and Robertson's Colorsound wah on this track.\"},{\"title\":\"Pop 'N Hiss: Thin Lizzy's Jailbreak (Vintage Guitar, Pete Prown)\",\"url\":\"https://www.vintageguitar.com/47675/pop-n-hiss-thin-lizzys-jailbreak/\",\"kind\":\"journalism\",\"note\":\"Recorded at Ramport (The Who's studio) with producer John Alcock and engineer Will Reid Dick. Both players' stacks were miked with Neumann U67s, and some of The Who's 4x12 Hiwatt cabs and maybe a head or two may have been used. Gorham: 'all Les Pauls and Marshalls', his sunburst Deluxe with mini-humbuckers; he often used a phaser on solos. Robertson: black '73 Les Paul Custom, WEM Copycat tape echo, Colorsound wah.\"}],\"disagreements\":\"Robertson's guitar: Deluxe with PAFs vs Custom. Cab: Marshall vs borrowed Hiwatt. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"jailbreak\",\"song_key\":\"thin-lizzy--jailbreak\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-gorham\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Gibson Les Paul Deluxe, sunburst\",\"pickup\":\"mini-humbuckers\",\"volume\":null,\"amp\":\"Marshall 100W stack\",\"cab\":\"Marshall 4x12 (Hiwatt 4x12 possible)\",\"mic\":\"Neumann U67\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Les Paul Deluxe (mini-humbuckers)\",\"on\":true},{\"order\":2,\"role\":\"other\",\"name\":\"Phaser (MXR Phase 90 per other accounts)\",\"on\":false,\"settingNotes\":\"Gorham often used a phaser on his solos (VG); not stated on this track's rhythm\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall\",\"on\":true}],\"notes\":\"Claim confidence: sunburst Deluxe with mini-humbuckers, 0.9 (Gorham in VG; MusicRadar); Marshall, 0.88; plays more of the rhythm on this track, 0.85. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5.5,\"mid\":6.5,\"treble\":6,\"presence\":6,\"tightness\":5.5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.86,\"status\":\"verified\",\"sources\":[{\"title\":\"Pop 'N Hiss: Thin Lizzy's Jailbreak (Vintage Guitar, Pete Prown)\",\"url\":\"https://www.vintageguitar.com/47675/pop-n-hiss-thin-lizzys-jailbreak/\",\"kind\":\"journalism\",\"note\":\"Recorded at Ramport (The Who's studio) with producer John Alcock and engineer Will Reid Dick. Both players' stacks were miked with Neumann U67s, and some of The Who's 4x12 Hiwatt cabs and maybe a head or two may have been used. Gorham: 'all Les Pauls and Marshalls', his sunburst Deluxe with mini-humbuckers; he often used a phaser on solos. Robertson: black '73 Les Paul Custom, WEM Copycat tape echo, Colorsound wah.\"},{\"title\":\"Scott Gorham and Brian Robertson tell the story of Thin Lizzy's Jailbreak (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/thin-lizzy-jailbreak-\",\"published\":\"2022-06-01\",\"kind\":\"interview\",\"note\":\"Robertson played the riff on the bottom three strings while Gorham played more of the rhythm. Robertson overdubbed the lead licks and wah motifs, cutting six takes and comping. Gear per the article: Robertson's '73 Les Paul Deluxe with vintage PAFs he fitted himself, Gorham's mini-humbucker Deluxe, Marshall amps, and Robertson's Colorsound wah on this track.\"}],\"disagreements\":\"Verified covers the guitar and amp only; the cab is uncertain. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"jailbreak\",\"song_key\":\"thin-lizzy--jailbreak\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"gtr-robertson-lead\",\"section_ids\":[\"Fills\",\"Solo\"],\"rig\":{\"guitar\":\"'73 Les Paul (Deluxe vs Custom, as above)\",\"pickup\":null,\"volume\":null,\"amp\":\"Marshall\",\"cab\":null,\"mic\":\"Neumann U67\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Les Paul\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Colorsound wah\",\"on\":true,\"settingNotes\":\"Named for this track (MusicRadar)\"},{\"order\":3,\"role\":\"delay\",\"name\":\"WEM Copycat tape echo\",\"on\":false,\"settingNotes\":\"His echo in that era (VG); use on this track unconfirmed\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Marshall\",\"on\":true}],\"notes\":\"Claim confidence: Colorsound wah on the title track's fills, 0.88 (MusicRadar; VG names it as his wah); overdubbed and comped from six takes, 0.85; Copycat on this track, 0.4. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":5.5,\"mid\":7,\"treble\":6,\"presence\":6,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":1.5,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Scott Gorham and Brian Robertson tell the story of Thin Lizzy's Jailbreak (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/thin-lizzy-jailbreak-\",\"published\":\"2022-06-01\",\"kind\":\"interview\",\"note\":\"Robertson played the riff on the bottom three strings while Gorham played more of the rhythm. Robertson overdubbed the lead licks and wah motifs, cutting six takes and comping. Gear per the article: Robertson's '73 Les Paul Deluxe with vintage PAFs he fitted himself, Gorham's mini-humbucker Deluxe, Marshall amps, and Robertson's Colorsound wah on this track.\"},{\"title\":\"Pop 'N Hiss: Thin Lizzy's Jailbreak (Vintage Guitar, Pete Prown)\",\"url\":\"https://www.vintageguitar.com/47675/pop-n-hiss-thin-lizzys-jailbreak/\",\"kind\":\"journalism\",\"note\":\"Recorded at Ramport (The Who's studio) with producer John Alcock and engineer Will Reid Dick. Both players' stacks were miked with Neumann U67s, and some of The Who's 4x12 Hiwatt cabs and maybe a head or two may have been used. Gorham: 'all Les Pauls and Marshalls', his sunburst Deluxe with mini-humbuckers; he often used a phaser on solos. Robertson: black '73 Les Paul Custom, WEM Copycat tape echo, Colorsound wah.\"}],\"disagreements\":\"Which guitar; whether the echo was used. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"legs\",\"song_key\":\"zz-top--legs\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Fills\",\"Solo\"],\"rig\":{\"guitar\":\"Custom Dean Z (one of two)\",\"pickup\":\"single DiMarzio Super Distortion, no volume or tone controls\",\"volume\":\"full (no controls)\",\"amp\":\"Legend 50W hybrid (tube preamp, solid-state power), 1x12 Celestion\",\"cab\":\"Legend's own 1x12 Celestion\",\"mic\":\"AKG 414, ~4 in from the cone, angled; Spectrasonics preamp; UA 176 limiter\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Dean Z, single Super Distortion\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Legend 50W hybrid 1x12\",\"on\":true},{\"order\":3,\"role\":\"mic\",\"name\":\"AKG 414\",\"on\":true},{\"order\":4,\"role\":\"comp\",\"name\":\"UA 176 limiter (recording chain)\",\"on\":true}],\"notes\":\"Claim confidence: Billy's lead on Legs is from the original Ardent band take, 0.88 (Manning, first-hand); Dean/Legend/414 for that take, 0.78 (album-wide '98%' plus MusicRadar, not song-specific). Character: compressed, saturated, mid-forward hard-rock lead from a hot single humbucker into a cranked hybrid 1x12. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"high-gain\",\"gain\":7.5,\"bass\":5,\"mid\":7,\"treble\":6,\"presence\":6,\"tightness\":6,\"compression\":6.5,\"chorus\":0,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Terry Manning reply: 'Question for Terry, ZZ Top Legs' (Pro Recording Workshop forum)\",\"url\":\"https://www.tapatalk.com/groups/prorecordingworkshop/question-for-terry-zz-top-legs-t3842554.html\",\"published\":\"2011-02-02\",\"kind\":\"tech-notes\",\"note\":\"Manning, first-hand: the Ardent band take of Legs was dropped; he rebuilt about 95% of it in his attic home studio in Memphis, kept only Billy's lead vocal and lead guitar, flew them in by hand, and played the bass and rhythm guitars himself, plus the Moog and DX parts.\"},{\"title\":\"Terry Manning interview (Tape Op #58)\",\"url\":\"https://tapeop.com/interviews/58/terry-manning\",\"published\":\"2007\",\"kind\":\"tech-notes\",\"note\":\"Engineer Manning: about 98% of Eliminator's guitar sounds came from one 50W Legend amp (tube preamp, solid-state output, one Celestion speaker), miked with an AKG 414 about 4 inches in front of the cone at an angle, never moved, through the console's Spectrasonics preamp and a UA 176 limiter.\"},{\"title\":\"Billy Gibbons and Terry Manning on Gimme All Your Lovin' (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/zz-top-billy-gibbons-gimme-all-your-lovin-guitar-story\",\"published\":\"2022-05-25\",\"kind\":\"interview\",\"note\":\"Manning: most of Eliminator was cut with Gibbons' custom Dean guitars (two of them), each with a single DiMarzio Super Distortion and no controls, recorded dry into the 50W Legend hybrid. Guitars were built section by section and double-tracked.\"}],\"disagreements\":\"Rig is album-wide, not documented for this song. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"legs\",\"song_key\":\"zz-top--legs\",\"scout_run\":\"toneB-2026-12-01T00:12Z\",\"tuning_link\":null,\"part_id\":\"rhythm\",\"section_ids\":[\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Manning says he played the rhythm guitars on the released Legs himself, in his attic studio, so the Dean/Legend album rig can't be assumed. His gear is undocumented. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5,\"mid\":6,\"treble\":6,\"presence\":6,\"tightness\":6.5,\"compression\":6,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.55,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Terry Manning reply: 'Question for Terry, ZZ Top Legs' (Pro Recording Workshop forum)\",\"url\":\"https://www.tapatalk.com/groups/prorecordingworkshop/question-for-terry-zz-top-legs-t3842554.html\",\"published\":\"2011-02-02\",\"kind\":\"tech-notes\",\"note\":\"Manning, first-hand: the Ardent band take of Legs was dropped; he rebuilt about 95% of it in his attic home studio in Memphis, kept only Billy's lead vocal and lead guitar, flew them in by hand, and played the bass and rhythm guitars himself, plus the Moog and DX parts.\"},{\"title\":\"ZZ Top's Billy Gibbons: The 1984 Eliminator interview (Jas Obrecht)\",\"url\":\"https://jasobrecht.substack.com/p/zz-tops-billy-gibbons-the-1984-eliminator\",\"kind\":\"interview\",\"note\":\"Gibbons: lots of doubled rhythm tracks; 'we turned the amps up to 10 and went for it'.\"}],\"disagreements\":\"Who played (Manning, 0.85 from his first-hand post) vs the general belief that it was Gibbons; rig unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"ball-and-biscuit\",\"song_key\":\"the-white-stripes--ball-and-biscuit\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"gtr-main\",\"section_ids\":[\"Intro\",\"Verse\"],\"rig\":{\"guitar\":\"1964 Airline 'JB Hutto' Res-O-Glass (album main guitar)\",\"pickup\":null,\"volume\":null,\"amp\":\"Contested: Fender Twin Reverb and/or Silvertone (Happy Mag) vs Toe Rag house amps (Selmer Zodiac / Vox AC30 claims)\",\"cab\":null,\"mic\":\"Shure and AKG dynamics, one per amp (album-level)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Airline Res-O-Glass\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"EHX Big Muff Pi\",\"on\":true,\"settingNotes\":\"'Touch of gain' on this song (Happy Mag): low sustain or a cleaned-up guitar volume, not full fuzz\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Twin Reverb / Silvertone (contested)\",\"on\":true}],\"notes\":\"Claim confidence: Big Muff at low gain on this song, 0.7 (Happy Mag names the song); Airline, 0.7 (album-level; GreatestSolos); amp, 0.4 (disputed). Character: sparse, gritty, dry blues tone with a lot of tape and room character. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4.5,\"bass\":5.5,\"mid\":6,\"treble\":6,\"presence\":5.5,\"tightness\":4,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":1.5},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Engineering the Sound: The White Stripes' 'Elephant' (Happy Mag)\",\"url\":\"https://happymag.tv/engineering-the-sound-the-white-stripes-elephant/\",\"published\":\"2021-04-23\",\"kind\":\"journalism\",\"note\":\"Elephant was cut at Toe Rag on 8-track. Main guitar a 1964 'JB Hutto' Res-O-Glass Airline (plus the Kay hollowbody), often into a Fender Twin Reverb or a Silvertone, miked with Shure and AKG dynamics, each amp usually on its own track. Only two pedals: a Big Muff on most songs ('the touch of gain on Ball and Biscuit') and a DigiTech Whammy WH-4.\"},{\"title\":\"Ball and Biscuit guitar solo (GreatestSolos)\",\"url\":\"https://greatestsolos.com/song/the-white-stripes-ball-and-biscuit/\",\"kind\":\"journalism\",\"note\":\"Secondary write-up citing Rolling Stone (#35 greatest solos): Jack plays every guitar part; the breaks are a chain of solos; Big Muff fuzz, and a Whammy WH-4 used to jump an octave up for the shrieking high notes; Airline guitar. Recorded April–May 2002 at Toe Rag.\"},{\"title\":\"Can't ignore the Elephant in the control room (New Cut Studios blog)\",\"url\":\"https://www.newcutstudios.co.uk/cant-ignore-the-elephant-in-the-control-room\",\"kind\":\"journalism\",\"note\":\"Engineer's analysis: which amps were used at Toe Rag is unresolved. Toe Rag's house amps (Vox AC30, Selmer Zodiac, etc.) and unsourced claims of a Selmer + AC30 pair compete with Jack's usual Silvertone 1485 + Twin. Guitar recorded on two amps to separate tracks.\"}],\"disagreements\":\"Amps at Toe Rag unresolved. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"ball-and-biscuit\",\"song_key\":\"the-white-stripes--ball-and-biscuit\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"gtr-solo\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Airline Res-O-Glass (album-level)\",\"pickup\":null,\"volume\":null,\"amp\":\"As main guitar (contested)\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Airline\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"EHX Big Muff Pi\",\"on\":true,\"settingNotes\":\"Full fuzz in the breaks\"},{\"order\":3,\"role\":\"other\",\"name\":\"DigiTech Whammy WH-4, octave up\",\"on\":true,\"settingNotes\":\"Used to jump an octave for the shrieking peaks (GreatestSolos); sweep in and out\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Twin / Silvertone (contested)\",\"on\":true}],\"notes\":\"Claim confidence: Big Muff in the solo breaks, 0.75; Whammy octave-up in these breaks, 0.6 (GreatestSolos only; Happy Mag credits Whammy-up to other songs on the album). Breaks escalate, so later solos are hotter. part_id provisional.\"},\"playback\":{\"family\":\"fuzz\",\"gain\":8.5,\"bass\":5.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":3.5,\"compression\":5.5,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":1.5},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Ball and Biscuit guitar solo (GreatestSolos)\",\"url\":\"https://greatestsolos.com/song/the-white-stripes-ball-and-biscuit/\",\"kind\":\"journalism\",\"note\":\"Secondary write-up citing Rolling Stone (#35 greatest solos): Jack plays every guitar part; the breaks are a chain of solos; Big Muff fuzz, and a Whammy WH-4 used to jump an octave up for the shrieking high notes; Airline guitar. Recorded April–May 2002 at Toe Rag.\"},{\"title\":\"Engineering the Sound: The White Stripes' 'Elephant' (Happy Mag)\",\"url\":\"https://happymag.tv/engineering-the-sound-the-white-stripes-elephant/\",\"published\":\"2021-04-23\",\"kind\":\"journalism\",\"note\":\"Elephant was cut at Toe Rag on 8-track. Main guitar a 1964 'JB Hutto' Res-O-Glass Airline (plus the Kay hollowbody), often into a Fender Twin Reverb or a Silvertone, miked with Shure and AKG dynamics, each amp usually on its own track. Only two pedals: a Big Muff on most songs ('the touch of gain on Ball and Biscuit') and a DigiTech Whammy WH-4.\"},{\"title\":\"Can't ignore the Elephant in the control room (New Cut Studios blog)\",\"url\":\"https://www.newcutstudios.co.uk/cant-ignore-the-elephant-in-the-control-room\",\"kind\":\"journalism\",\"note\":\"Engineer's analysis: which amps were used at Toe Rag is unresolved. Toe Rag's house amps (Vox AC30, Selmer Zodiac, etc.) and unsourced claims of a Selmer + AC30 pair compete with Jack's usual Silvertone 1485 + Twin. Guitar recorded on two amps to separate tracks.\"}],\"disagreements\":\"Whammy on this song comes from one secondary source. Amps unresolved. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"whiskey-in-the-jar\",\"song_key\":\"thin-lizzy--whiskey-in-the-jar\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Intro\",\"Riff\"],\"rig\":{\"guitar\":\"Fender Stratocaster\",\"pickup\":null,\"volume\":null,\"amp\":\"HH Electronics transistor amp\",\"cab\":\"HH's own cab; Leslie for the riff double\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Stratocaster\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"Sola Sound Tone Bender\",\"on\":true,\"settingNotes\":\"Volume used as a boost into the amp (GW); the fuzz amount isn't stated, and the record sounds sustained rather than buzzy, so keep it low\"},{\"order\":3,\"role\":\"delay\",\"name\":\"WEM Watkins Copicat\",\"on\":true,\"settingNotes\":\"Run partly as a volume boost (GW); any audible echo is subtle\"},{\"order\":4,\"role\":\"amp\",\"name\":\"HH Electronics transistor amp\",\"on\":true},{\"order\":5,\"role\":\"other\",\"name\":\"Leslie rotating speaker\",\"on\":true,\"settingNotes\":\"One of two double-tracked riff passes (MR)\"}],\"notes\":\"Claim confidence: HH transistor amp, 0.9 (MR, GW; two separate Bell interviews); Strat, 0.8 (MR); Tone Bender + Copicat as volume boosts, 0.78 (GW); Leslie on the riff double, 0.75 (MR). Character: sweet, sustained, singing single-note lead with a slight Leslie shimmer on the doubled riff. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":4.5,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":5,\"chorus\":1.5,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Eric Bell on Thin Lizzy's Whisky In The Jar (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/whiskey-in-the-jar-eric-bell-thin-lizzy-interview\",\"published\":\"2024-02-05\",\"kind\":\"interview\",\"note\":\"Lead overdubs at Decca: Bell's Strat into his new HH transistor amp, with the riff double-tracked through a revolving Leslie cabinet for sustain. Intro, riff and solo were worked out beforehand.\"},{\"title\":\"Eric Bell on reinventing Whiskey in the Jar (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/eric-bell-on-thin-lizzy-whiskey-in-the-jar\",\"published\":\"2025-12-01\",\"kind\":\"interview\",\"note\":\"Bell on the record's tone: HH Electronics transistor amp without enough volume, so he used the volume on a WEM Watkins Copicat echo and on a Sola Sound Tone Bender fuzz to get it loud. Every note worked out before the session.\"}],\"disagreements\":\"The HH amp is backed by two interviews, but the full chain only partly. Playback is our starting point (chorus stands in for the Leslie).\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"whiskey-in-the-jar\",\"song_key\":\"thin-lizzy--whiskey-in-the-jar\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"lead\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Fender Stratocaster\",\"pickup\":null,\"volume\":null,\"amp\":\"HH Electronics transistor amp\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Stratocaster\",\"on\":true},{\"order\":2,\"role\":\"fuzz\",\"name\":\"Sola Sound Tone Bender\",\"on\":true,\"settingNotes\":\"Volume used as a boost into the amp (GW); the fuzz amount isn't stated, and the record sounds sustained rather than buzzy, so keep it low\"},{\"order\":3,\"role\":\"delay\",\"name\":\"WEM Watkins Copicat\",\"on\":true,\"settingNotes\":\"Run partly as a volume boost (GW); any audible echo is subtle\"},{\"order\":4,\"role\":\"amp\",\"name\":\"HH Electronics transistor amp\",\"on\":true},{\"order\":5,\"role\":\"other\",\"name\":\"Leslie rotating speaker\",\"on\":false,\"settingNotes\":\"Riff double only\"}],\"notes\":\"Claim confidence: same HH/Strat/boost rig, 0.78; Leslie on the solo not claimed. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":4.5,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":1.5,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.78,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Eric Bell on reinventing Whiskey in the Jar (Guitar World)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/eric-bell-on-thin-lizzy-whiskey-in-the-jar\",\"published\":\"2025-12-01\",\"kind\":\"interview\",\"note\":\"Bell on the record's tone: HH Electronics transistor amp without enough volume, so he used the volume on a WEM Watkins Copicat echo and on a Sola Sound Tone Bender fuzz to get it loud. Every note worked out before the session.\"},{\"title\":\"Eric Bell on Thin Lizzy's Whisky In The Jar (MusicRadar / Total Guitar)\",\"url\":\"https://www.musicradar.com/news/whiskey-in-the-jar-eric-bell-thin-lizzy-interview\",\"published\":\"2024-02-05\",\"kind\":\"interview\",\"note\":\"Lead overdubs at Decca: Bell's Strat into his new HH transistor amp, with the riff double-tracked through a revolving Leslie cabinet for sustain. Intro, riff and solo were worked out beforehand.\"}],\"disagreements\":\"Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"doctor-doctor\",\"song_key\":\"ufo--doctor-doctor\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"gtr-schenker\",\"section_ids\":[\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Gibson Flying V, late 1960s\",\"pickup\":\"bridge humbucker (assumed for riffs)\",\"volume\":null,\"amp\":\"Marshall 50W plexi; tone controls 10, volume ~8 (1984) / 'probably everything on 10' (VG)\",\"cab\":\"Marshall 4x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Flying V (late '60s)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Cry Baby / Vox wah, parked\",\"on\":false,\"settingNotes\":\"Mainly a lead-break tool (GP 1984); unknown on riffs\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 50W plexi, all controls 10 (volume ~8)\",\"on\":true}],\"notes\":\"Claim confidence: Flying V + 50W Marshall in this era, 0.85 (GP 1984, VG; era-level, not song-specific); dimed amp, 0.75; wah off on rhythm, 0.5. Character: punchy, mid-heavy plexi crunch from a cranked 50W, not high-gain. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":5,\"mid\":7,\"treble\":6.5,\"presence\":6,\"tightness\":5.5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.78,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Michael Schenker, May 1984 Guitar Player interview (Jas Obrecht, republished)\",\"url\":\"https://www.guitarplayer.com/guitarists/michael-schenker-guitar-player-may-1984\",\"published\":\"2025-01-10\",\"kind\":\"interview\",\"note\":\"Schenker wrote the Doctor Doctor riff (Phenomenon, 1974). His main guitar since age 16 was a late-'60s Gibson Flying V; studio setup the same as live: 50W Marshalls and a Cry Baby wah, played loud. Amp settings everything on 10 except volume on 8; he uses the wah like an equalizer on lead breaks.\"},{\"title\":\"Michael Schenker: Acoustic Album, Electric Gear (Vintage Guitar, Pete Prown)\",\"url\":\"https://www.vintageguitar.com/3893/michael-schenker/\",\"kind\":\"interview\",\"note\":\"His '70s UFO rig: an older 50W plexi Marshall and a wah, sometimes a Vox, sometimes an old Dunlop. He swept the wah until he found the sound and left it parked at that 'sweet spot', with the Flying V straight into the wah and the amp, probably everything on 10.\"}],\"disagreements\":\"Rig is era-level for Schenker in UFO, not documented for this song. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"doctor-doctor\",\"song_key\":\"ufo--doctor-doctor\",\"scout_run\":\"toneB-2026-12-01T00:19Z\",\"tuning_link\":null,\"part_id\":\"gtr-schenker\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Gibson Flying V, late 1960s\",\"pickup\":null,\"volume\":null,\"amp\":\"Marshall 50W plexi, dimed\",\"cab\":\"Marshall 4x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Flying V (late '60s)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Cry Baby / Vox wah, parked\",\"on\":true,\"settingNotes\":\"Parked part-way as a fixed midrange filter ('sweet spot'), not swept\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 50W plexi, all controls 10 (volume ~8)\",\"on\":true}],\"notes\":\"Claim confidence: parked wah on lead breaks, 0.85 (GP 1984 and VG, both from Schenker); era-level. Character: focused, nasal, singing midrange lead with long sustain. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7.5,\"bass\":4,\"mid\":8,\"treble\":6,\"presence\":5.5,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Michael Schenker, May 1984 Guitar Player interview (Jas Obrecht, republished)\",\"url\":\"https://www.guitarplayer.com/guitarists/michael-schenker-guitar-player-may-1984\",\"published\":\"2025-01-10\",\"kind\":\"interview\",\"note\":\"Schenker wrote the Doctor Doctor riff (Phenomenon, 1974). His main guitar since age 16 was a late-'60s Gibson Flying V; studio setup the same as live: 50W Marshalls and a Cry Baby wah, played loud. Amp settings everything on 10 except volume on 8; he uses the wah like an equalizer on lead breaks.\"},{\"title\":\"Michael Schenker: Acoustic Album, Electric Gear (Vintage Guitar, Pete Prown)\",\"url\":\"https://www.vintageguitar.com/3893/michael-schenker/\",\"kind\":\"interview\",\"note\":\"His '70s UFO rig: an older 50W plexi Marshall and a wah, sometimes a Vox, sometimes an old Dunlop. He swept the wah until he found the sound and left it parked at that 'sweet spot', with the Flying V straight into the wah and the amp, probably everything on 10.\"}],\"disagreements\":\"Era-level evidence. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"down-down\",\"song_key\":\"status-quo--down-down\",\"scout_run\":\"toneB-2026-12-01T00:35Z\",\"tuning_link\":\"OPEN_G\",\"part_id\":\"gtr-rossi\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"1957 Fender Telecaster (later green), likely\",\"pickup\":\"bridge single-coil (assumed)\",\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"'57 Telecaster (likely)\",\"on\":true,\"settingNotes\":\"Open G tuning, capo up to sound in B\"},{\"order\":2,\"role\":\"amp\",\"name\":\"Undocumented amp, cranked loud in the room\",\"on\":true}],\"notes\":\"Claim confidence: open G with capo to B, 0.88 (Rossi in Uncut, first-hand); live-in-the-room take with cranked amps and spill, 0.88 (Uncut, Guitar.com: Parfitt in two separate interviews); '57 Tele on this 1974 session, 0.6 (inferred from VG); 1974 amp make unknown, so null. Character: bright, driving Telecaster crunch with room spill, played very hard. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":4.5,\"mid\":6,\"treble\":7,\"presence\":6.5,\"tightness\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.72,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The Making Of… Status Quo's Down Down (Uncut)\",\"url\":\"https://www.uncut.co.uk/features/the-making-of-status-quo-s-down-down-14572/\",\"published\":\"2013-12-12\",\"kind\":\"interview\",\"note\":\"Recorded at IBC Studios, Portland Place, with the band sitting in a circle and the amps cranked all around them, around 1–2 a.m. Parfitt: volume was everything. Rossi: it's in a G tuning with a capo, so the key is B; about 180 bpm.\"},{\"title\":\"Interview: Status Quo – No Substitute For Class (Guitar.com / Guitar & Bass)\",\"url\":\"https://guitar.com/features/interview-status-quo/\",\"published\":\"2016-03-14\",\"kind\":\"interview\",\"note\":\"Parfitt on the classic-era albums: all in one room, sitting in a circle with the amps up loud; mic spill was a big part of the sound on vinyl.\"},{\"title\":\"Status Quo's Francis Rossi (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/18470/status-quos-francis-rossi/\",\"kind\":\"interview\",\"note\":\"Rossi bought his '57 Telecaster (later the green one) in 1967. Around 2013 he said he hadn't recorded with it for over 25 years, which implies he did record with it before then. Says he'd ideally use just an AC30 and that a Marshall and a Tele don't belong together (a later-era view).\"}],\"disagreements\":\"Amp is unknown, and the guitar is inferred. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"down-down\",\"song_key\":\"status-quo--down-down\",\"scout_run\":\"toneB-2026-12-01T00:35Z\",\"tuning_link\":null,\"part_id\":\"gtr-parfitt\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"amp\",\"name\":\"Undocumented amp, cranked loud in the room\",\"on\":true}],\"notes\":\"Claim confidence: Parfitt's rhythm cut live with the band, amp 'excruciatingly loud', 0.85 (Uncut; Guitar.com). His guitar, tuning and amp on this take are unsourced; tuning_link is left null instead of assuming Rossi's open G. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":6.5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The Making Of… Status Quo's Down Down (Uncut)\",\"url\":\"https://www.uncut.co.uk/features/the-making-of-status-quo-s-down-down-14572/\",\"published\":\"2013-12-12\",\"kind\":\"interview\",\"note\":\"Recorded at IBC Studios, Portland Place, with the band sitting in a circle and the amps cranked all around them, around 1–2 a.m. Parfitt: volume was everything. Rossi: it's in a G tuning with a capo, so the key is B; about 180 bpm.\"},{\"title\":\"Interview: Status Quo – No Substitute For Class (Guitar.com / Guitar & Bass)\",\"url\":\"https://guitar.com/features/interview-status-quo/\",\"published\":\"2016-03-14\",\"kind\":\"interview\",\"note\":\"Parfitt on the classic-era albums: all in one room, sitting in a circle with the amps up loud; mic spill was a big part of the sound on vinyl.\"}],\"disagreements\":\"Gear unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"rock-bottom\",\"song_key\":\"ufo--rock-bottom\",\"scout_run\":\"toneB-2026-12-01T00:35Z\",\"tuning_link\":null,\"part_id\":\"gtr-schenker\",\"section_ids\":[\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Gibson Flying V, late 1960s\",\"pickup\":\"bridge humbucker (assumed)\",\"volume\":null,\"amp\":\"Marshall 50W plexi, dimed\",\"cab\":\"Marshall 4x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Flying V (late '60s)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Cry Baby / Vox wah, parked\",\"on\":false,\"settingNotes\":\"Lead-break tool; unknown on riffs\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 50W plexi, controls 10 (volume ~8)\",\"on\":true}],\"notes\":\"Claim confidence: Flying V + 50W Marshall at the time of Phenomenon, 0.85 (era-level; GP 1984, VG); recorded at Morgan with Leo Lyons, 0.8. Character: cranked-plexi riffing, heavier than the rest of the album. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":5.5,\"mid\":7,\"treble\":6.5,\"presence\":6,\"tightness\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.78,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Michael Schenker, May 1984 Guitar Player interview (Jas Obrecht, republished)\",\"url\":\"https://www.guitarplayer.com/guitarists/michael-schenker-guitar-player-may-1984\",\"published\":\"2025-01-10\",\"kind\":\"interview\",\"note\":\"Schenker wrote the Doctor Doctor and Rock Bottom riffs on Phenomenon. Late-'60s Gibson Flying V since age 16; studio setup same as live: 50W Marshalls and a Cry Baby, played loud, everything on 10 except volume on 8; uses the wah like an EQ on lead breaks.\"},{\"title\":\"Michael Schenker: Acoustic Album, Electric Gear (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/3893/michael-schenker/\",\"kind\":\"interview\",\"note\":\"'70s UFO rig: older 50W plexi Marshall plus a Vox or old Dunlop wah, swept to a 'sweet spot' and left there; Flying V straight into the wah and the amp, probably everything on 10.\"},{\"title\":\"Phenomenon (UFO album) (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Phenomenon_%28UFO_album%29\",\"kind\":\"journalism\",\"note\":\"Recorded at Morgan Studios, London, produced by Leo Lyons. Schenker quote: Rock Bottom started as a riff in rehearsal and grew by adding riffs; he wanted a song to improvise in. Used as a lead only.\"},{\"title\":\"UFO classic era feature (Rock Candy magazine, issue 2)\",\"url\":\"https://www.rockcandymag.com/storage/app/media/latest-issue/Issue2/articles/UFO.pdf\",\"kind\":\"journalism\",\"note\":\"Band-member recollection: Morgan Studios, Willesden; Leo Lyons producing; the album is soft and almost acoustic apart from Michael's solos; Doctor Doctor and Rock Bottom are the rock tracks.\"}],\"disagreements\":\"Era-level rig evidence, not song-specific. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"rock-bottom\",\"song_key\":\"ufo--rock-bottom\",\"scout_run\":\"toneB-2026-12-01T00:35Z\",\"tuning_link\":null,\"part_id\":\"gtr-schenker\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Gibson Flying V, late 1960s\",\"pickup\":null,\"volume\":null,\"amp\":\"Marshall 50W plexi, dimed\",\"cab\":\"Marshall 4x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Flying V (late '60s)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Cry Baby / Vox wah, parked\",\"on\":true,\"settingNotes\":\"Parked as a fixed midrange filter on lead breaks\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Marshall 50W plexi, controls 10 (volume ~8)\",\"on\":true}],\"notes\":\"Claim confidence: parked wah on leads, 0.85 (era-level; two Schenker interviews); an extended, improvised solo section, 0.8 (Schenker quote via Wikipedia). part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7.5,\"bass\":4,\"mid\":8,\"treble\":6,\"presence\":5.5,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Michael Schenker, May 1984 Guitar Player interview (Jas Obrecht, republished)\",\"url\":\"https://www.guitarplayer.com/guitarists/michael-schenker-guitar-player-may-1984\",\"published\":\"2025-01-10\",\"kind\":\"interview\",\"note\":\"Schenker wrote the Doctor Doctor and Rock Bottom riffs on Phenomenon. Late-'60s Gibson Flying V since age 16; studio setup same as live: 50W Marshalls and a Cry Baby, played loud, everything on 10 except volume on 8; uses the wah like an EQ on lead breaks.\"},{\"title\":\"Michael Schenker: Acoustic Album, Electric Gear (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/3893/michael-schenker/\",\"kind\":\"interview\",\"note\":\"'70s UFO rig: older 50W plexi Marshall plus a Vox or old Dunlop wah, swept to a 'sweet spot' and left there; Flying V straight into the wah and the amp, probably everything on 10.\"},{\"title\":\"Phenomenon (UFO album) (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Phenomenon_%28UFO_album%29\",\"kind\":\"journalism\",\"note\":\"Recorded at Morgan Studios, London, produced by Leo Lyons. Schenker quote: Rock Bottom started as a riff in rehearsal and grew by adding riffs; he wanted a song to improvise in. Used as a lead only.\"}],\"disagreements\":\"Era-level evidence. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"ballroom-blitz\",\"song_key\":\"sweet--ballroom-blitz\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-scott\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Gibson ES-335, red 1963\",\"pickup\":null,\"volume\":null,\"amp\":\"Jennings AC40 + H&H prototype combo, blended\",\"cab\":\"combos' own speakers\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson ES-335 (red, 1963)\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"John Hornby Skewes treble booster\",\"on\":true},{\"order\":3,\"role\":\"delay\",\"name\":\"Watkins Copicat (used partly as a second boost)\",\"on\":true,\"settingNotes\":\"Echo use on this track unknown; keep echo low\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Jennings AC40 (cleaner side)\",\"on\":true},{\"order\":5,\"role\":\"amp\",\"name\":\"H&H prototype combo (dirtier side)\",\"on\":true}],\"notes\":\"Claim confidence: ES-335 + treble booster + Copicat boost into AC40/H&H as his 1973 rig, 0.75 (Scott, one interview, era-level); identical guitars doubled left and right, 0.8. Character: bright, boosted AC-style chime-crunch with open ringing chords, wide in stereo. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":4.5,\"mid\":6,\"treble\":7,\"presence\":6.5,\"tightness\":5,\"compression\":4,\"chorus\":0,\"delay\":0.5,\"reverb\":2,\"loFi\":0},\"confidence\":0.72,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Andy Scott's wild times and triumphs with the Sweet (Guitar World, Jon Wiederhorn)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/the-sweet-andy-scott\",\"published\":\"2026-07-18\",\"kind\":\"interview\",\"note\":\"Scott: the band played on their own records from Wig-Wam Bam on. His gear at the time: red 1963 ES-335, an old John Hornby Skewes treble booster rehoused in a pedal, and a Watkins Copicat with a built-in boost (two boosters) into a Jennings AC40, plus a dirty prototype H&H combo. His sound mixed a slightly dirty amp with a slightly cleaner one. As the only guitarist he doubled identical guitars left and right, using ringing strings rather than palm muting.\"}],\"disagreements\":\"Single interview at era level; not confirmed for this song. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"ballroom-blitz\",\"song_key\":\"sweet--ballroom-blitz\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-scott\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Gibson ES-335, red 1963\",\"pickup\":null,\"volume\":null,\"amp\":\"Jennings AC40 + H&H prototype\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson ES-335 (red, 1963)\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"John Hornby Skewes treble booster\",\"on\":true},{\"order\":3,\"role\":\"delay\",\"name\":\"Watkins Copicat (used partly as a second boost)\",\"on\":true,\"settingNotes\":\"Echo use on this track unknown; keep echo low\"},{\"order\":4,\"role\":\"amp\",\"name\":\"Jennings AC40 (cleaner side)\",\"on\":true},{\"order\":5,\"role\":\"amp\",\"name\":\"H&H prototype combo (dirtier side)\",\"on\":true}],\"notes\":\"Claim confidence: same era rig, 0.7; solo-specific settings not documented. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":7,\"bass\":4.5,\"mid\":6.5,\"treble\":7,\"presence\":6.5,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":1,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.68,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Andy Scott's wild times and triumphs with the Sweet (Guitar World, Jon Wiederhorn)\",\"url\":\"https://www.guitarworld.com/artists/guitarists/the-sweet-andy-scott\",\"published\":\"2026-07-18\",\"kind\":\"interview\",\"note\":\"Scott: the band played on their own records from Wig-Wam Bam on. His gear at the time: red 1963 ES-335, an old John Hornby Skewes treble booster rehoused in a pedal, and a Watkins Copicat with a built-in boost (two boosters) into a Jennings AC40, plus a dirty prototype H&H combo. His sound mixed a slightly dirty amp with a slightly cleaner one. As the only guitarist he doubled identical guitars left and right, using ringing strings rather than palm muting.\"}],\"disagreements\":\"Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"blowin-free\",\"song_key\":\"wishbone-ash--blowin-free\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-powell\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Outro\"],\"rig\":{\"guitar\":\"Gibson Flying V, 1967\",\"pickup\":null,\"volume\":null,\"amp\":\"Two tweed Fender 4x10 Concerts (Powell's studio amps)\",\"cab\":\"Concerts' own 4x10\",\"mic\":\"Close and distant mic on each amp\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"'67 Gibson Flying V\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Tweed Fender Concert 4x10 (x2)\",\"on\":true}],\"notes\":\"Claim confidence: '67 Flying V on this track, 0.9 (Powell: 'every song on Argus'); tweed Concerts close+distant miked, 0.75 (Powell, GW 2020, era-level studio practice); no pedals, 0.7; guitars double-tracked, 0.8 (Louder). Character: clean-leaning, articulate, sweet tweed breakup; melodic twin-lead tone, not heavy. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4.5,\"bass\":5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":3.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Pop 'N Hiss: Wishbone Ash's Argus (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/39559/pop-n-hiss-wishbone-ashs-argus/\",\"kind\":\"interview\",\"note\":\"Powell: his '67 Flying V was used on every song on Argus; Ted Turner mainly played Strats. Blowin' Free was Powell's favourite track; the harmony vocals were inspired by Steve Miller.\"},{\"title\":\"Wishbone Ash's Andy Powell: 'We were the second generation...' (Guitar World)\",\"url\":\"https://www.guitarworld.com/features/wishbone-ashs-andy-powell-we-were-the-second-generation-youd-already-had-beck-clapton-page-green-it-was-up-to-us-to-carry-the-torch\",\"published\":\"2020-02-25\",\"kind\":\"interview\",\"note\":\"Powell: on stage they used Orange OR100s. In the studio he found vintage tweed Fender amps best and had two 4x10 Concerts, close- and distant-miked. No pedals: for a solo you just turned the guitar up.\"},{\"title\":\"Wishbone Ash – Blowin' Free: The Story Behind The Song (Louder / Classic Rock)\",\"url\":\"https://www.loudersound.com/features/blowin-free-wishbone-ash\",\"published\":\"2024-06-13\",\"kind\":\"journalism\",\"note\":\"Ted Turner: Blowin' Free was the first song he played slide on; with no lap steel, he fitted an extension nut to raise the action on his black Les Paul Custom. Argus was the band's first 16-track record (De Lane Lea, Wembley), which let them double-track guitars. Both guitarists claim the opening riff.\"}],\"disagreements\":\"Amp is era-level from one interview. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"blowin-free\",\"song_key\":\"wishbone-ash--blowin-free\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-turner\",\"section_ids\":[\"Solo\"],\"rig\":{\"guitar\":\"Gibson Les Paul Custom, black, with an extension nut (raised action for slide)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Black Les Paul Custom with extension nut, played as a slide guitar\",\"on\":true}],\"notes\":\"Claim confidence: slide solo on a black Les Paul Custom with raised action, 0.88 (Turner, first-hand, Louder 2024); amp unknown. Character: Ry Cooder-inspired singing slide. Tuning for the slide part not stated. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":5,\"mid\":6.5,\"treble\":6,\"presence\":5.5,\"tightness\":4.5,\"compression\":4.5,\"chorus\":0,\"delay\":0.5,\"reverb\":3,\"loFi\":0},\"confidence\":0.82,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Wishbone Ash – Blowin' Free: The Story Behind The Song (Louder / Classic Rock)\",\"url\":\"https://www.loudersound.com/features/blowin-free-wishbone-ash\",\"published\":\"2024-06-13\",\"kind\":\"journalism\",\"note\":\"Ted Turner: Blowin' Free was the first song he played slide on; with no lap steel, he fitted an extension nut to raise the action on his black Les Paul Custom. Argus was the band's first 16-track record (De Lane Lea, Wembley), which let them double-track guitars. Both guitarists claim the opening riff.\"}],\"disagreements\":\"Single source. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"blowin-free\",\"song_key\":\"wishbone-ash--blowin-free\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-turner\",\"section_ids\":[\"Intro\",\"Riff\",\"Verse\",\"Outro\"],\"rig\":{\"guitar\":\"Fender Stratocaster (likely; Turner 'mainly Strats' on Argus)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Stratocaster (likely)\",\"on\":true}],\"notes\":\"Claim confidence: Strat on Turner's non-slide parts, 0.6 (VG album-level); amp unknown. Both guitarists claim the opening riff; the twin-guitar outro is famous. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4.5,\"bass\":4.5,\"mid\":5.5,\"treble\":7,\"presence\":6.5,\"tightness\":5,\"compression\":3.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.55,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Pop 'N Hiss: Wishbone Ash's Argus (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/39559/pop-n-hiss-wishbone-ashs-argus/\",\"kind\":\"interview\",\"note\":\"Powell: his '67 Flying V was used on every song on Argus; Ted Turner mainly played Strats. Blowin' Free was Powell's favourite track; the harmony vocals were inspired by Steve Miller.\"},{\"title\":\"Wishbone Ash – Blowin' Free: The Story Behind The Song (Louder / Classic Rock)\",\"url\":\"https://www.loudersound.com/features/blowin-free-wishbone-ash\",\"published\":\"2024-06-13\",\"kind\":\"journalism\",\"note\":\"Ted Turner: Blowin' Free was the first song he played slide on; with no lap steel, he fitted an extension nut to raise the action on his black Les Paul Custom. Argus was the band's first 16-track record (De Lane Lea, Wembley), which let them double-track guitars. Both guitarists claim the opening riff.\"}],\"disagreements\":\"Guitar inferred; amp unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"cum-on-feel-the-noize\",\"song_key\":\"slade--cum-on-feel-the-noize\",\"scout_run\":\"toneB-2026-12-01T00:40Z\",\"tuning_link\":null,\"part_id\":\"gtr-hill\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Small studio amp chosen by Chas Chandler instead of the 200W stage rig (possibly the borrowed Hendrix 'box' amp, model unknown)\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"amp\",\"name\":\"Small combo (model unknown)\",\"on\":true}],\"notes\":\"Claim confidence: small amp in the studio instead of the stage stack, 0.65 (Hill, era-level); Hendrix's amp on this 1973 track, 0.3 (Powell says they kept it 'for years'). Guitar unknown. Character: dense, crunchy glam-stomp rhythm, recorded smaller than it sounds. part_id provisional: no fret² chart yet.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":5.5,\"mid\":6.5,\"treble\":6,\"presence\":5.5,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.45,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Feel The Noize! Dave Hill interview (Guitarist, January 1989; transcribed on the Slade Story blog)\",\"url\":\"http://sladestory.blogspot.com/1989/01/feel-noize-dave-hill.html\",\"published\":\"1989-01\",\"kind\":\"interview\",\"note\":\"Hill: producer Chas Chandler had them leave the big stage gear (double cabs, 200W) and use a little amp at Olympic Studios, Barnes, for the early-'70s singles, including the run with Cum On Feel The Noize.\"},{\"title\":\"Slade autodiscography with Don Powell (Trouser Press)\",\"url\":\"https://trouserpress.com/slade-autodiscography-with-drummer-don-powell/\",\"kind\":\"interview\",\"note\":\"Powell: on Play It Loud (1970) Hill couldn't get a guitar sound, so Chandler borrowed Jimi Hendrix's 'little box amplifier'; Slade kept it for years. Model not named.\"}],\"disagreements\":\"Weak, era-level evidence. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"little-wing\",\"song_key\":\"stevie-ray-vaughan--little-wing\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":\"HALF\",\"part_id\":\"gtr-srv\",\"section_ids\":[\"Intro\",\"Theme\",\"Jazzy middle\"],\"rig\":{\"guitar\":\"Fender Stratocaster 'Number One' (likely for this track)\",\"pickup\":null,\"volume\":null,\"amp\":\"Dumble Steel String Singer + two Fender Vibroverbs, run together\",\"cab\":\"Dumble 4x12 (EV) + Vibroverb 1x15\",\"mic\":\"Shure SM57s close on one Vibroverb speaker and on the Dumble cab (Mullen's documented practice)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Stratocaster 'Number One' (likely)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Dumble Steel String Singer 150W + Dumble 4x12 (EV)\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Vibroverb x2\",\"on\":true}],\"notes\":\"Claim confidence: recorded at the Power Station in 1984, 0.9; Weather-sessions rig of Dumble SSS + two Vibroverbs, 0.75 (GW, documented for other tracks from the session); Number One on this track, 0.65; SM57 mic setup, 0.55 (Mullen, earlier session); any pedal, unknown. Tuning: SRV's usual Eb, 0.7 (not confirmed by these sources). Character: loud, very clean amps with heavy strings; the grit comes from how hard he picks. part_id provisional.\"},\"playback\":{\"family\":\"clean\",\"gain\":3.5,\"bass\":5.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":3.5,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.7,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Stevie Ray Vaughan's Epic \\\"Little Wing\\\" (Guitar World, Tony Grassi)\",\"url\":\"https://www.guitarworld.com/features/stevie-ray-vaughans-epic-little-wing\",\"published\":\"2011-06-15\",\"kind\":\"journalism\",\"note\":\"Instrumental cover recorded in 1984 at the Power Station, NYC, released after his death on The Sky Is Crying (1991).\"},{\"title\":\"Stevie Ray Vaughan: Weather Report (Guitar World)\",\"url\":\"https://www.guitarworld.com/features/stevie-ray-vaughan-weather-report\",\"kind\":\"journalism\",\"note\":\"Couldn't Stand the Weather basics at the Power Station were mostly cut live in single takes. Voodoo Child used Number One into his new 150W Dumble Steel String Singer with a Dumble 4x12 and two Fender Vibroverbs, cranked very loud. Extra Weather-session songs later came out on reissues and The Sky Is Crying.\"},{\"title\":\"Richard Mullen on making blues magic (Guitar World, 2003 interview)\",\"url\":\"https://www.guitarworld.com/features/stevie-ray-vaughan-producer-richard-mullen\",\"kind\":\"interview\",\"note\":\"Mullen, who engineered SRV's records including The Sky Is Crying: one SM57 on a Fender Vibroverb with a 15-inch Altec and one on a Dumble 4x12 with EVs and a Dumble head, 3-4 inches off the cabinet at 45 degrees. He describes this for the Texas Flood sessions; we treat it as era practice, not as Little Wing evidence.\"}],\"disagreements\":\"Rig documented for the session, not for this track; pedals unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"little-wing\",\"song_key\":\"stevie-ray-vaughan--little-wing\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":\"HALF\",\"part_id\":\"gtr-srv\",\"section_ids\":[\"Climax\",\"Outro\"],\"rig\":{\"guitar\":\"Fender Stratocaster 'Number One' (likely for this track)\",\"pickup\":null,\"volume\":null,\"amp\":\"Dumble Steel String Singer + two Fender Vibroverbs, run together\",\"cab\":\"Dumble 4x12 (EV) + Vibroverb 1x15\",\"mic\":\"Shure SM57s close on one Vibroverb speaker and on the Dumble cab (Mullen's documented practice)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Stratocaster 'Number One' (likely)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Dumble Steel String Singer 150W + Dumble 4x12 (EV)\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Vibroverb x2\",\"on\":true}],\"notes\":\"Claim confidence: same session rig, 0.75; louder, harder-picked climax, 0.8 (heard on the record, per Louder's description of the 'raucous uprising'); boost pedal unknown. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":5.5,\"mid\":6.5,\"treble\":6.5,\"presence\":6.5,\"tightness\":5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Stevie Ray Vaughan: Weather Report (Guitar World)\",\"url\":\"https://www.guitarworld.com/features/stevie-ray-vaughan-weather-report\",\"kind\":\"journalism\",\"note\":\"Couldn't Stand the Weather basics at the Power Station were mostly cut live in single takes. Voodoo Child used Number One into his new 150W Dumble Steel String Singer with a Dumble 4x12 and two Fender Vibroverbs, cranked very loud. Extra Weather-session songs later came out on reissues and The Sky Is Crying.\"},{\"title\":\"How Stevie Ray Vaughan took Jimi Hendrix's Little Wing to spectacular new heights (Louder, Henry Yates)\",\"url\":\"https://www.loudersound.com/features/how-stevie-ray-vaughan-took-jimi-hendrixs-little-wing-to-spectacular-new-heights\",\"published\":\"2022-04-15\",\"kind\":\"journalism\",\"note\":\"Describes how the arrangement moves from jazzier playing in the second minute to a raucous third minute and a shivering hammer-on ending.\"}],\"disagreements\":\"Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"sympathy-for-the-devil\",\"song_key\":\"the-rolling-stones--sympathy-for-the-devil\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-keith-lead\",\"section_ids\":[\"Solo\",\"Outro fills\"],\"rig\":{\"guitar\":\"Gibson Les Paul Custom, 1957 (three pickups, painted by Keith)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"'57 Les Paul Custom\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"Treble booster (only in the AC30 account)\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Vox AC30 OR Triumph solid-state (disputed)\",\"on\":true}],\"notes\":\"Claim confidence: '57 Les Paul Custom, 0.85 (MusicRadar + VG/Babiuk + Godard-footage observation); amp AC30 + treble boost, 0.5 vs Triumph solid-state, 0.4. Character: very bright, cutting, thin-mids, almost Tele-like stinging tone. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6,\"bass\":3.5,\"mid\":6,\"treble\":8,\"presence\":7.5,\"tightness\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0.5},\"confidence\":0.7,\"status\":\"contested\",\"sources\":[{\"title\":\"How The Rolling Stones created Sympathy For The Devil (MusicRadar, Neil Crossley)\",\"url\":\"https://www.yahoo.com/entertainment/articles/mick-came-song-very-dylan-130000840.html\",\"published\":\"2025-06-28\",\"kind\":\"journalism\",\"note\":\"Recorded 4-10 June 1968 at Olympic. Richards played bass. The solo comes at 2:48, played on a '57 Les Paul Custom through a Vox AC30 with a treble boost.\"},{\"title\":\"Pop 'N Hiss: The Rolling Stones' Beggars Banquet (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/68084/pop-n-hiss-the-rolling-stones-beggars-banquet/\",\"kind\":\"journalism\",\"note\":\"Andy Babiuk believes the solo is Keith's '57 Les Paul Custom (painted with a moon design) through a rare British solid-state Triumph amp with a distinctive tremolo.\"},{\"title\":\"Isolated Track: Keith Richards Guitar Solo On Sympathy For The Devil (Bobby Owsinski)\",\"url\":\"https://bobbyowsinskiblog.com/sympathy-for-the-devil-solo/\",\"kind\":\"journalism\",\"note\":\"In the Godard footage Keith appears to be playing his 1957 Les Paul Custom through what looks like a Vox AC30. He also played bass on the track.\"}],\"disagreements\":\"Amp: MusicRadar says Vox AC30 + treble boost, and Owsinski thinks the footage shows an AC30. Babiuk (VG) says a Triumph solid-state. Guitar agreed. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"sympathy-for-the-devil\",\"song_key\":\"the-rolling-stones--sympathy-for-the-devil\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":null,\"part_id\":\"gtr-rhythm\",\"section_ids\":[\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Placeholder: MusicRadar says the rhythm guitars sit low in the groove and come forward around 2:30; player and gear not documented (Keith was on bass for the basic track). Confidence 0.3. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4,\"bass\":4.5,\"mid\":6,\"treble\":6,\"presence\":5.5,\"tightness\":5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0.5},\"confidence\":0.3,\"status\":\"needs-review\",\"sources\":[{\"title\":\"How The Rolling Stones created Sympathy For The Devil (MusicRadar, Neil Crossley)\",\"url\":\"https://www.yahoo.com/entertainment/articles/mick-came-song-very-dylan-130000840.html\",\"published\":\"2025-06-28\",\"kind\":\"journalism\",\"note\":\"Recorded 4-10 June 1968 at Olympic. Richards played bass. The solo comes at 2:48, played on a '57 Les Paul Custom through a Vox AC30 with a treble boost.\"}],\"disagreements\":\"Unknown player and gear; null rather than guess.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"who-are-you\",\"song_key\":\"the-who--who-are-you\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-pete-main\",\"section_ids\":[\"Intro\",\"Verse\",\"Chorus\",\"Bridge\"],\"rig\":{\"guitar\":\"Gibson Les Paul (likely a modded Les Paul Deluxe)\",\"pickup\":null,\"volume\":null,\"amp\":\"Gelf preamp, recorded direct in the control room (no amp in the room)\",\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson Les Paul (Deluxe, per Whotabs era list)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Gelf preamp (DI to desk)\",\"on\":true},{\"order\":3,\"role\":\"reverb\",\"name\":\"Plate echo (studio)\",\"on\":true}],\"notes\":\"Claim confidence: Les Paul through Gelf preamp in the control room with plate echo, 0.85 (Astley, first-hand, SOS); Deluxe model, 0.6 (Whotabs era list). Character: compressed, tight, direct-preamp crunch with a plate tail, powerful and slightly dry. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":5,\"mid\":6.5,\"treble\":6.5,\"presence\":6,\"tightness\":7,\"compression\":6,\"chorus\":0,\"delay\":0,\"reverb\":3.5,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tracks: The Who 'Who Are You?' (Sound On Sound, Richard Buskin)\",\"url\":\"https://www.soundonsound.com/techniques/classic-tracks-who-who-are-you\",\"published\":\"2005-05\",\"kind\":\"interview\",\"note\":\"Jon Astley: Pete played the main guitar part on a Gibson Les Paul, recorded by Glyn Johns in Ramport's control room through a Gelf preamp with plate echo. Apart from the overdubbed lead vocal, lead guitar, bass, drums and piano, the track is mostly Pete's home demo, including his acoustic guitar, rhythm guitar and keyboards.\"},{\"title\":\"Pete's Gear: guitar equipment history (Whotabs)\",\"url\":\"https://www.thewho.net/whotabs/gear/guitar/history.html\",\"kind\":\"tech-notes\",\"note\":\"Who Are You LP (1978): Les Paul Deluxes with mini-humbuckers and a DiMarzio Dual Sound in the middle position; a '59 Gretsch 6120; MESA/Boogie combos; Fender combos including a silverface Super Reverb with a Gelf preamp; and Boogie preamps going direct into compression and the desk. Lists a 1968 Gibson J-200 and a D'Angelico New Yorker, with a note about Music Must Change and Who Are You.\"}],\"disagreements\":\"Only one first-hand source for the song (Whotabs is an era list). Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"who-are-you\",\"song_key\":\"the-who--who-are-you\",\"scout_run\":\"toneB-2026-12-01T00:47Z\",\"tuning_link\":null,\"part_id\":\"gtr-pete-acoustic-demo\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"The acoustic guitar comes from Pete's home demo, 0.8 (SOS). Whether it is the J-200, 0.35 (Whotabs wording is ambiguous). The demo's electric rhythm guitar gear is unknown. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5,\"mid\":5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Classic Tracks: The Who 'Who Are You?' (Sound On Sound, Richard Buskin)\",\"url\":\"https://www.soundonsound.com/techniques/classic-tracks-who-who-are-you\",\"published\":\"2005-05\",\"kind\":\"interview\",\"note\":\"Jon Astley: Pete played the main guitar part on a Gibson Les Paul, recorded by Glyn Johns in Ramport's control room through a Gelf preamp with plate echo. Apart from the overdubbed lead vocal, lead guitar, bass, drums and piano, the track is mostly Pete's home demo, including his acoustic guitar, rhythm guitar and keyboards.\"},{\"title\":\"Pete's Gear: guitar equipment history (Whotabs)\",\"url\":\"https://www.thewho.net/whotabs/gear/guitar/history.html\",\"kind\":\"tech-notes\",\"note\":\"Who Are You LP (1978): Les Paul Deluxes with mini-humbuckers and a DiMarzio Dual Sound in the middle position; a '59 Gretsch 6120; MESA/Boogie combos; Fender combos including a silverface Super Reverb with a Gelf preamp; and Boogie preamps going direct into compression and the desk. Lists a 1968 Gibson J-200 and a D'Angelico New Yorker, with a note about Music Must Change and Who Are You.\"}],\"disagreements\":\"Model uncertain; null used.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"the-joker\",\"song_key\":\"steve-miller-band--the-joker\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":null,\"part_id\":\"gtr-12str-rhythm\",\"section_ids\":[\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"Guild 12-string acoustic\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":\"Miked acoustic (details not given) + Capitol echo chamber\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Guild 12-string acoustic\",\"on\":true}],\"notes\":\"Claim confidence: Guild 12-string rhythm, 0.9 (Miller essay + GP interview); tuned down a whole step to D and played in G shapes, 0.75 (GP only, so sounding key F). tuning_link left null: no house code confirmed for whole-step-down tuning. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4.5,\"mid\":5,\"treble\":7,\"presence\":6.5,\"tightness\":5,\"compression\":4.5,\"chorus\":1,\"delay\":0,\"reverb\":4,\"loFi\":0},\"confidence\":0.85,\"status\":\"verified\",\"sources\":[{\"title\":\"J50: The Evolution of The Joker (Steve Miller essay, stevemillerband.com)\",\"url\":\"https://www.stevemillerband.com/j50-the-evolution-of-the-joker/\",\"published\":\"2023-09-15\",\"kind\":\"interview\",\"note\":\"Miller's own account. Cut at Capitol Studio B in July 1973 with engineer Jay Ranellucci. The basic track had Miller on a Martin acoustic 6-string playing the bass line in unison with Gerald Johnson's Fender bass, plus a 12-string acoustic rhythm part on his old Guild. The slide solo chain was Stratocaster > wah > Leslie > Manny's Overdrive > his brother's '59 Fender Bassman (hot-rodded by Dan Healy) > Les Paul's Capitol echo chamber. Wolf whistles were added on the spot.\"},{\"title\":\"Steve Miller reveals how he made The Joker (Guitar Player, Art Thompson)\",\"url\":\"https://www.guitarplayer.com/players/steve-miller-the-joker\",\"published\":\"2023-07-12\",\"kind\":\"interview\",\"note\":\"Miller: played it on a Guild 12-string acoustic tuned down to D, in the G position. Solo on his Strat set up for slide, run through a Leslie, probably an overdrive pedal, with wah for the wolf whistle. Tracks done at Capitol in two days.\"}],\"disagreements\":null}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"the-joker\",\"song_key\":\"steve-miller-band--the-joker\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":null,\"part_id\":\"gtr-6str-bassline\",\"section_ids\":[\"Intro\",\"Verse\"],\"rig\":{\"guitar\":\"Martin acoustic 6-string\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":\"Miked by Jay Ranellucci (details not given)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Martin acoustic 6-string\",\"on\":true}],\"notes\":\"Claim confidence: Martin acoustic doubling the bass line in unison with the bass, 0.85 (Miller essay only). part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":6,\"mid\":5,\"treble\":5.5,\"presence\":5,\"tightness\":6,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.8,\"status\":\"needs-review\",\"sources\":[{\"title\":\"J50: The Evolution of The Joker (Steve Miller essay, stevemillerband.com)\",\"url\":\"https://www.stevemillerband.com/j50-the-evolution-of-the-joker/\",\"published\":\"2023-09-15\",\"kind\":\"interview\",\"note\":\"Miller's own account. Cut at Capitol Studio B in July 1973 with engineer Jay Ranellucci. The basic track had Miller on a Martin acoustic 6-string playing the bass line in unison with Gerald Johnson's Fender bass, plus a 12-string acoustic rhythm part on his old Guild. The slide solo chain was Stratocaster > wah > Leslie > Manny's Overdrive > his brother's '59 Fender Bassman (hot-rodded by Dan Healy) > Les Paul's Capitol echo chamber. Wolf whistles were added on the spot.\"}],\"disagreements\":\"Single source.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"the-joker\",\"song_key\":\"steve-miller-band--the-joker\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":null,\"part_id\":\"gtr-slide-solo\",\"section_ids\":[\"Solo\",\"Wolf whistles\"],\"rig\":{\"guitar\":\"Fender Stratocaster set up for slide\",\"pickup\":null,\"volume\":null,\"amp\":\"1959 Fender Bassman (hot-rodded by Dan Healy)\",\"cab\":\"Bassman 4x10\",\"mic\":\"Into Capitol's Les Paul-designed echo chamber\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Stratocaster (slide setup)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Wah-wah pedal\",\"on\":true,\"settingNotes\":\"Swept for the wolf whistles\"},{\"order\":3,\"role\":\"other\",\"name\":\"Leslie speaker\",\"on\":true},{\"order\":4,\"role\":\"od\",\"name\":\"Manny's Overdrive pedal\",\"on\":true},{\"order\":5,\"role\":\"amp\",\"name\":\"'59 Fender Bassman\",\"on\":true},{\"order\":6,\"role\":\"reverb\",\"name\":\"Capitol echo chamber\",\"on\":true}],\"notes\":\"Claim confidence: Strat slide > wah > Leslie > overdrive > '59 Bassman > echo chamber, 0.9 (Miller in two separate first-hand accounts; GP hedges on the overdrive). Slide tuning not stated. Character: warbling Leslie slide, mild overdrive, roomy chamber tail. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":4.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":4.5,\"compression\":4.5,\"chorus\":3,\"delay\":0,\"reverb\":5,\"loFi\":0},\"confidence\":0.88,\"status\":\"verified\",\"sources\":[{\"title\":\"J50: The Evolution of The Joker (Steve Miller essay, stevemillerband.com)\",\"url\":\"https://www.stevemillerband.com/j50-the-evolution-of-the-joker/\",\"published\":\"2023-09-15\",\"kind\":\"interview\",\"note\":\"Miller's own account. Cut at Capitol Studio B in July 1973 with engineer Jay Ranellucci. The basic track had Miller on a Martin acoustic 6-string playing the bass line in unison with Gerald Johnson's Fender bass, plus a 12-string acoustic rhythm part on his old Guild. The slide solo chain was Stratocaster > wah > Leslie > Manny's Overdrive > his brother's '59 Fender Bassman (hot-rodded by Dan Healy) > Les Paul's Capitol echo chamber. Wolf whistles were added on the spot.\"},{\"title\":\"Steve Miller reveals how he made The Joker (Guitar Player, Art Thompson)\",\"url\":\"https://www.guitarplayer.com/players/steve-miller-the-joker\",\"published\":\"2023-07-12\",\"kind\":\"interview\",\"note\":\"Miller: played it on a Guild 12-string acoustic tuned down to D, in the G position. Solo on his Strat set up for slide, run through a Leslie, probably an overdrive pedal, with wah for the wolf whistle. Tracks done at Capitol in two days.\"}],\"disagreements\":\"chorus 3 is our stand-in for the Leslie. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"samba-pa-ti\",\"song_key\":\"santana--samba-pa-ti\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-carlos\",\"section_ids\":[\"Intro\",\"Theme\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Two or three Fender Twin Reverbs, cranked\",\"cab\":\"Twins' 2x12s\",\"mic\":\"Three mics per amp: near-ish, far in front, and a high room corner\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson SG Special (P-90) OR Les Paul Special/Custom (disputed)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Wah, parked half-open (disputed)\",\"on\":true,\"settingNotes\":\"Mid-sweep, if used\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Twin Reverb x2-3, cranked\",\"on\":true}],\"notes\":\"Claim confidence: Twins cranked, 0.9 (Carlos + VG + Rolie); room-heavy three-mic capture, 0.8 (Carlos); guitar SG Special 0.45 vs Les Paul Special/Custom 0.45 (VG and Rolie's 'probably' against Carlos himself); half-open wah, 0.45 (GP writer vs Rolie's doubt). Character: singing, vocal sustain from loud Twins, warm with lots of room. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":5,\"mid\":7,\"treble\":5,\"presence\":5,\"tightness\":4.5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":4,\"loFi\":0},\"confidence\":0.72,\"status\":\"contested\",\"sources\":[{\"title\":\"Fretprints: Santana's Abraxas (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/89046/fretprints-santanas-abraxas/\",\"kind\":\"journalism\",\"note\":\"Abraxas was recorded 17 April to 2 May 1970 at Wally Heider's with Fred Catero. Minimal rig: Carlos favoured a modified, repainted black SG Special with P-90s into modified Twin Reverbs at full volume.\"},{\"title\":\"Gregg Rolie on recording Abraxas and Samba Pa Ti (MusicRadar)\",\"url\":\"https://www.musicradar.com/news/gregg-rolie-santana-abraxas-samba-pa-ti-interview\",\"published\":\"2022-07-28\",\"kind\":\"interview\",\"note\":\"Rolie: the lead was an overdub that Carlos played until his headphones fell off. Rolie thinks it was probably the red SG Special with P-90s, likely into a Fender Twin. He doubts the open-wah story: 'I don't recall anything other than a reverb of some sort.'\"},{\"title\":\"How Santana took their fusion to new realms with Abraxas (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/how-santana-took-their-blues-rock-jazz-fusion-to-exotic-new-realms-with-abraxas\",\"kind\":\"interview\",\"note\":\"The writer says Carlos set his wah half-open on Samba Pa Ti. Carlos: by Abraxas he had moved from the Woodstock SG Special to a Les Paul Special and a cherry Les Paul Custom. He used two or three Twins on Samba Pa Ti (Boogies came in '72), three mics per instrument to catch the room, and no pedals except a wah.\"}],\"disagreements\":\"Guitar: SG Special (VG, Rolie 'probably') vs Les Paul Special/Custom (Carlos says he had moved on by Abraxas). Wah half-open (GP writer) vs Rolie recalling only reverb. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"samba-pa-ti\",\"song_key\":\"santana--samba-pa-ti\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-carlos\",\"section_ids\":[\"Latin groove\",\"Climax\",\"Outro\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Two or three Fender Twin Reverbs, cranked\",\"cab\":\"Twins' 2x12s\",\"mic\":\"Three mics per amp: near-ish, far in front, and a high room corner\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson SG Special (P-90) OR Les Paul Special/Custom (disputed)\",\"on\":true},{\"order\":2,\"role\":\"wah\",\"name\":\"Wah, parked half-open (disputed)\",\"on\":true,\"settingNotes\":\"Mid-sweep, if used\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Twin Reverb x2-3, cranked\",\"on\":true}],\"notes\":\"Same contested rig as the theme; he digs in harder for more sustain and controlled feedback. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":5,\"mid\":7,\"treble\":5.5,\"presence\":5.5,\"tightness\":4.5,\"compression\":5.5,\"chorus\":0,\"delay\":0,\"reverb\":4,\"loFi\":0},\"confidence\":0.68,\"status\":\"contested\",\"sources\":[{\"title\":\"Fretprints: Santana's Abraxas (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/89046/fretprints-santanas-abraxas/\",\"kind\":\"journalism\",\"note\":\"Abraxas was recorded 17 April to 2 May 1970 at Wally Heider's with Fred Catero. Minimal rig: Carlos favoured a modified, repainted black SG Special with P-90s into modified Twin Reverbs at full volume.\"},{\"title\":\"Gregg Rolie on recording Abraxas and Samba Pa Ti (MusicRadar)\",\"url\":\"https://www.musicradar.com/news/gregg-rolie-santana-abraxas-samba-pa-ti-interview\",\"published\":\"2022-07-28\",\"kind\":\"interview\",\"note\":\"Rolie: the lead was an overdub that Carlos played until his headphones fell off. Rolie thinks it was probably the red SG Special with P-90s, likely into a Fender Twin. He doubts the open-wah story: 'I don't recall anything other than a reverb of some sort.'\"},{\"title\":\"How Santana took their fusion to new realms with Abraxas (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/how-santana-took-their-blues-rock-jazz-fusion-to-exotic-new-realms-with-abraxas\",\"kind\":\"interview\",\"note\":\"The writer says Carlos set his wah half-open on Samba Pa Ti. Carlos: by Abraxas he had moved from the Woodstock SG Special to a Les Paul Special and a cherry Les Paul Custom. He used two or three Twins on Samba Pa Ti (Boogies came in '72), three mics per instrument to catch the room, and no pedals except a wah.\"}],\"disagreements\":\"As for the theme. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"hey-there-delilah\",\"song_key\":\"plain-white-t-s--hey-there-delilah\",\"scout_run\":\"toneB-2026-12-01T00:56Z\",\"tuning_link\":null,\"part_id\":\"gtr-acoustic\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Claim confidence: the original (All That We Needed, 2005) is just voice and acoustic guitar, 0.85 (Songfacts); the 2006 single re-recording with Sean O'Keefe adds strings and organ, 0.8. Guitar model, tuning and capo not documented in the interviews checked. Character: bright fingerpicked steel-string, close and intimate. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4.5,\"mid\":5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Hey There Delilah by Plain White T's (Songfacts)\",\"url\":\"https://www.songfacts.com/facts/plain-white-ts/hey-there-delilah\",\"kind\":\"journalism\",\"note\":\"The 2005 original is voice and acoustic guitar only. The better-known 2006 version with producer Sean O'Keefe added strings, organ and other parts.\"},{\"title\":\"Hey There Delilah, Plain White T's (Mix)\",\"url\":\"https://www.mixonline.com/recording/hey-there-delilah-plain-white-ts\",\"kind\":\"journalism\",\"note\":\"Mastering engineer Maita: a simple vocal and simple guitar, with a little lower-midrange cleanup to give the vocal space.\"}],\"disagreements\":\"Gear unknown; nulls rather than guesses.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"black-magic-woman\",\"song_key\":\"santana--black-magic-woman\",\"scout_run\":\"toneB-2026-12-01T01:15Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-carlos\",\"section_ids\":[\"Intro\",\"Verse fills\",\"Solo\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Two or three Fender Twin Reverbs at full volume\",\"cab\":\"Twins' 2x12s\",\"mic\":\"Three mics per amp including far and room positions\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson SG Special (P-90) OR Les Paul Special/Custom (disputed)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Fender Twin Reverb x2-3, cranked\",\"on\":true}],\"notes\":\"Claim confidence: cranked Twins, 0.88 (Carlos + VG); room-heavy miking, 0.8 (Carlos); guitar SG Special 0.45 vs Les Paul Special/Custom 0.45; wah on this song not documented. Character: singing, overdriven sustain that comes from loud amps, warm mids. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5.5,\"bass\":5,\"mid\":7,\"treble\":5,\"presence\":5,\"tightness\":4.5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":4,\"loFi\":0},\"confidence\":0.72,\"status\":\"contested\",\"sources\":[{\"title\":\"How Santana took their fusion to new realms with Abraxas (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/how-santana-took-their-blues-rock-jazz-fusion-to-exotic-new-realms-with-abraxas\",\"published\":\"2021-01-27\",\"kind\":\"interview\",\"note\":\"Abraxas was cut at Wally Heider and Pacific Recording in April 1970. Carlos says he aimed for Wes Montgomery, Otis Rush and Gábor Szabó on Black Magic Woman/Gypsy Queen. He used two or three Twins (Boogies came in '72), three mics per amp, and no pedals except a wah. By then he had moved from the Woodstock SG to a Les Paul Special and a cherry Les Paul Custom.\"},{\"title\":\"Fretprints: Santana's Abraxas (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/89046/fretprints-santanas-abraxas/\",\"kind\":\"journalism\",\"note\":\"Minimal rig: a repainted SG Special with P-90s into modified Twin Reverbs at full volume. The Black Magic Woman intro, taken from Szabó's Gypsy Queen, has sparse lines over Rolie's organ, then bends and a sustaining overdriven tone.\"}],\"disagreements\":\"Guitar: VG says SG Special; Carlos says by Abraxas he had moved to Les Paul Special/Custom. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"black-magic-woman\",\"song_key\":\"santana--black-magic-woman\",\"scout_run\":\"toneB-2026-12-01T01:15Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-carlos\",\"section_ids\":[\"Gypsy Queen\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":\"Two or three Fender Twin Reverbs at full volume\",\"cab\":\"Twins' 2x12s\",\"mic\":\"Three mics per amp including far and room positions\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Gibson SG Special (P-90) OR Les Paul Special/Custom (disputed)\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Fender Twin Reverb x2-3, cranked\",\"on\":true}],\"notes\":\"Same contested rig. He plays more aggressively over the faster Gypsy Queen groove. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":5,\"mid\":7,\"treble\":5.5,\"presence\":5.5,\"tightness\":5,\"compression\":5.5,\"chorus\":0,\"delay\":0,\"reverb\":3.5,\"loFi\":0},\"confidence\":0.68,\"status\":\"contested\",\"sources\":[{\"title\":\"How Santana took their fusion to new realms with Abraxas (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/how-santana-took-their-blues-rock-jazz-fusion-to-exotic-new-realms-with-abraxas\",\"published\":\"2021-01-27\",\"kind\":\"interview\",\"note\":\"Abraxas was cut at Wally Heider and Pacific Recording in April 1970. Carlos says he aimed for Wes Montgomery, Otis Rush and Gábor Szabó on Black Magic Woman/Gypsy Queen. He used two or three Twins (Boogies came in '72), three mics per amp, and no pedals except a wah. By then he had moved from the Woodstock SG to a Les Paul Special and a cherry Les Paul Custom.\"},{\"title\":\"Fretprints: Santana's Abraxas (Vintage Guitar)\",\"url\":\"https://www.vintageguitar.com/89046/fretprints-santanas-abraxas/\",\"kind\":\"journalism\",\"note\":\"Minimal rig: a repainted SG Special with P-90s into modified Twin Reverbs at full volume. The Black Magic Woman intro, taken from Szabó's Gypsy Queen, has sparse lines over Rolie's organ, then bends and a sustaining overdriven tone.\"}],\"disagreements\":\"As above. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"renegade\",\"song_key\":\"styx--renegade\",\"scout_run\":\"toneB-2026-12-01T01:15Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-shaw\",\"section_ids\":[\"Riff\",\"Verse\",\"Solo\"],\"rig\":{\"guitar\":\"Gibson Les Paul, brown sunburst (Nashville-made)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Brown-sunburst Les Paul\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"Copy of JY's 'Yoshinarator' preamp (for leads, if used here)\",\"on\":true,\"settingNotes\":\"Leads only\"}],\"notes\":\"Claim confidence: Les Pauls by Shaw and JY on the track, 0.8 (GP 2024); Shaw's brown-sunburst Les Paul on Pieces of Eight, 0.8 (Shaw, era interview); preamp boost for leads, 0.45; amp unknown. Character: thick humbucker hard-rock crunch, saturated lead. part_id provisional.\"},\"playback\":{\"family\":\"high-gain\",\"gain\":7,\"bass\":5.5,\"mid\":6.5,\"treble\":6,\"presence\":6,\"tightness\":6.5,\"compression\":5.5,\"chorus\":0,\"delay\":0.5,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Tommy Shaw on the Styx hit Renegade (Guitar Player, Gary Graff)\",\"url\":\"https://www.guitarplayer.com/news/tommy-shaw-on-styx-renegade\",\"published\":\"2024-12-16\",\"kind\":\"journalism\",\"note\":\"Renegade, from 1978's Pieces of Eight, is filled with Les Pauls played by Shaw and James 'JY' Young. Shaw first worked the song out on piano.\"},{\"title\":\"Tommy Shaw: The Guitar Player Interview (transcribed on racerrecords.com)\",\"url\":\"https://www.racerrecords.com/styx/GPIntTS.html\",\"kind\":\"interview\",\"note\":\"Shaw: a brown-sunburst Nashville-made Les Paul found by tech Tom 'Rocco' Reedy, which he used on The Grand Illusion, Cornerstone and Pieces of Eight. His only effects were a Cry Baby wah and a copy of JY's 'Yoshinarator' preamp, used only for leads. This is around the Cornerstone era, so not specific to Renegade.\"}],\"disagreements\":\"Amp and which parts each guitarist played aren't documented. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"renegade\",\"song_key\":\"styx--renegade\",\"scout_run\":\"toneB-2026-12-01T01:15Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-jy\",\"section_ids\":[\"Riff\",\"Chorus\"],\"rig\":{\"guitar\":\"Gibson Les Paul (model not specified)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Les Paul\",\"on\":true}],\"notes\":\"Claim confidence: JY also on Les Paul, 0.75 (GP 2024); part split and amp unknown. part_id provisional.\"},\"playback\":{\"family\":\"high-gain\",\"gain\":6.5,\"bass\":5.5,\"mid\":6,\"treble\":6,\"presence\":6,\"tightness\":6.5,\"compression\":5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.45,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Tommy Shaw on the Styx hit Renegade (Guitar Player, Gary Graff)\",\"url\":\"https://www.guitarplayer.com/news/tommy-shaw-on-styx-renegade\",\"published\":\"2024-12-16\",\"kind\":\"journalism\",\"note\":\"Renegade, from 1978's Pieces of Eight, is filled with Les Pauls played by Shaw and James 'JY' Young. Shaw first worked the song out on piano.\"}],\"disagreements\":\"Part assignment unknown; null used.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"cross-road-blues\",\"song_key\":\"robert-johnson--cross-road-blues\",\"scout_run\":\"toneB-2026-12-01T01:15Z\",\"tuning_link\":null,\"part_id\":\"gtr-acoustic\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Borrowed acoustic, model unknown\",\"on\":true}],\"notes\":\"Claim confidence: recorded 27 November 1936 in San Antonio, 0.85; on a guitar Don Law borrowed after Johnson's arrest, 0.6 (Driggs' 1961 letter to Law, reported second-hand); Kalamazoo KG-14 on this track, 0.2 (popular claim, unproven). Tuning not established here: null. Character: solo flat-top, raw and percussive slide, 1936 direct-to-disc lo-fi. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4,\"mid\":6,\"treble\":6,\"presence\":5.5,\"tightness\":5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":1,\"loFi\":6},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Legendary Guitars: Robert Johnson's Kalamazoo KG-14 and Gibson L-1 (American Songwriter, Davis Inman)\",\"url\":\"https://americansongwriter.com/legendary-guitars-robert-johnsons-kalamazoo-kg-14-and-gibson-l-1/\",\"published\":\"2012-01-09\",\"kind\":\"journalism\",\"note\":\"Per Frank Driggs' 1961 letter to Don Law, Johnson was jailed after the first day, so Law had to borrow a guitar. That makes it probable that the guitar on Cross Road Blues (27 November) differs from the one used on day one. Nobody ever asked Law which guitar it was.\"},{\"title\":\"Robert Johnson's Guitars (Thomas Muck, Substack)\",\"url\":\"https://tommuck.substack.com/p/robert-johnsons-guitars\",\"kind\":\"journalism\",\"note\":\"Repeats Law's account of a guitar borrowed for the San Antonio sessions at the Gunter Hotel: 'It could be anything.'\"}],\"disagreements\":\"The guitar is unknown; the popular KG-14 claim is unproven. loFi reflects the 1936 recording.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"fly-like-an-eagle\",\"song_key\":\"steve-miller-band--fly-like-an-eagle\",\"scout_run\":\"toneB-2026-12-01T01:22Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-miller\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Fender Stratocaster\",\"pickup\":null,\"volume\":null,\"amp\":\"1959 Fender Bassman\",\"cab\":\"Bassman 4x10\",\"mic\":\"Shure SM57 on the amp (home studio, Novato)\",\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Fender Stratocaster\",\"on\":true},{\"order\":2,\"role\":\"delay\",\"name\":\"Maestro Echoplex\",\"on\":true,\"settingNotes\":\"Set so the repeats fall in triplets: a staggered, bouncy delay\"},{\"order\":3,\"role\":\"amp\",\"name\":\"'59 Fender Bassman\",\"on\":true}],\"notes\":\"Claim confidence: Strat > Echoplex (triplet repeats) > '59 Bassman with an SM57, 0.88 (Miller, first-hand and song-specific, Guitar Player 2023); guitar parts overdubbed at his Novato home studio over a 16-track mix, 0.85. Character: clean-to-edge Strat funk with a rhythmic tape-echo bounce. part_id provisional.\"},\"playback\":{\"family\":\"clean\",\"gain\":3.5,\"bass\":4.5,\"mid\":5.5,\"treble\":6.5,\"presence\":6,\"tightness\":6,\"compression\":4.5,\"chorus\":0,\"delay\":5,\"reverb\":2.5,\"loFi\":0.5},\"confidence\":0.82,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Steve Miller reveals the recording secrets behind Fly Like an Eagle (Guitar Player, Art Thompson)\",\"url\":\"https://www.guitarplayer.com/players/steve-miller-fly-like-an-eagle\",\"published\":\"2023-07-27\",\"kind\":\"interview\",\"note\":\"Miller: a Stratocaster through his '59 Fender Bassman with an Echoplex in line, set so the repeats played in triplets for a staggered delay. He overdubbed guitars and vocals at home in Novato onto an 8-track copy of the 16-track mix, with an SM57 on the guitar amp. The synth effects were added after mixing.\"}],\"disagreements\":\"One source, but first-hand and specific to the song. Playback is our starting point; delay time should be a dotted or triplet subdivision of the tempo.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"bullfrog-blues\",\"song_key\":\"rory-gallagher--bullfrog-blues\",\"scout_run\":\"toneB-2026-12-01T01:22Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-rory\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"1961 Fender Stratocaster\",\"pickup\":null,\"volume\":\"Amp flat out; level and dirt set from the guitar's volume knob\",\"amp\":\"Vox AC30 Top Boost (Normal channel)\",\"cab\":\"AC30 2x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"'61 Stratocaster\",\"on\":true},{\"order\":2,\"role\":\"od\",\"name\":\"Dallas Rangemaster treble booster\",\"on\":true},{\"order\":3,\"role\":\"amp\",\"name\":\"Vox AC30 Top Boost, Normal channel\",\"on\":true}],\"notes\":\"Claim confidence: '61 Strat + AC30 on Live In Europe, 0.88 (MusicRadar, album-specific); Rangemaster into the Normal channel, 0.75 (Daniel Gallagher, era-level); setup specific to this song not documented. Character: aggressive, bright, cutting AC30 crunch that cleans up with the guitar volume. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":6.5,\"bass\":4.5,\"mid\":6.5,\"treble\":7.5,\"presence\":7,\"tightness\":5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.82,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Rory Gallagher's gear: the key guitars, amps and effects (MusicRadar)\",\"url\":\"https://www.musicradar.com/news/guitars/rory-gallaghers-gear-the-key-guitars-amps-and-effects-546815\",\"kind\":\"journalism\",\"note\":\"Gear photographed from his estate. The Vox AC30 Top Boost, driven hard with the guitar volume controlling the sound, and the 1961 Stratocaster are both listed as heard on Live In Europe (1972).\"},{\"title\":\"Rory Gallagher: the guitar gear behind the legend (Guitar World, Henry Yates)\",\"url\":\"https://www.guitarworld.com/features/rory-gallagher-gear-behind-the-legend\",\"published\":\"2023-07-25\",\"kind\":\"interview\",\"note\":\"Nephew Daniel Gallagher: from about '67 Rory ran a Dallas Rangemaster treble booster into the AC30's Normal channel with his Strat, amp all the way up and volume controlled from the guitar. This was the core rig of his early live periods, including Live In Europe.\"}],\"disagreements\":\"Rig documented for the album and era, not for this song (live recording, 1972). Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"black-magic-woman\",\"song_key\":\"peter-green--black-magic-woman\",\"scout_run\":\"toneB-2026-12-01T01:22Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-green\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"1959 Gibson Les Paul Standard (neck pickup magnet reversed)\",\"pickup\":\"Both pickups together gives the nasal out-of-phase sound (pickup selection on this song not documented)\",\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"'59 Les Paul Standard, magnetically out-of-phase neck pickup\",\"on\":true}],\"notes\":\"Claim confidence: the '59 Les Paul used to write and record this song, 0.85 (Guitar Player); reversed neck pickup magnet, 0.8 (Dantzig's measurement, reported in GP); amp unknown for these 1968 sessions (the 50W Marshall + 4x12 is from his 1966 Bluesbreakers days, 0.3 here). Character: smooth, vocal, slightly nasal Les Paul with gentle breakup and reverb. This lane key credits Peter Green; the record is Fleetwood Mac's 1968 single. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4.5,\"bass\":5,\"mid\":6,\"treble\":5.5,\"presence\":5,\"tightness\":5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":4,\"loFi\":0.5},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Discover the key to Peter Green's 'magic' 1959 Les Paul tone (Guitar Player)\",\"url\":\"https://www.guitarplayer.com/players/fleetwood-mac-peter-green-gibson-les-paul-electric-guitar-tone-humbuckers-pickups\",\"kind\":\"journalism\",\"note\":\"Green's 1959 Les Paul Standard was used to write and record Black Magic Woman, Oh Well and Green Manalishi. Its nasal tone comes from magnetically out-of-phase pickups, which Jol Dantzig measured as reversed magnet polarity.\"},{\"title\":\"Peter Green on guitar, Fleetwood Mac and the Yardbirds (Guitar.com)\",\"url\":\"https://guitar.com/features/interviews/peter-green-on-guitar-fleetwood-mac-the-yardbirds-and-more/\",\"kind\":\"interview\",\"note\":\"When he joined the Bluesbreakers (1966), Green bought a sunburst 1959 Les Paul and a 50W Marshall with one 4x12. Era context only.\"}],\"disagreements\":\"Amp unknown; null rather than assume the 1966 Marshall. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"smoking-gun\",\"song_key\":\"robert-cray--smoking-gun\",\"scout_run\":\"toneB-2026-12-01T01:26Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-cray\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Late-'50s sunburst Fender Stratocaster ('57 per GW, '58 maple-neck per Cray)\",\"pickup\":null,\"volume\":null,\"amp\":\"Fender Super Reverb + Fender Twin Reverb (his studio setup c.1987-89)\",\"cab\":\"Super 4x10 + Twin 2x12\",\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Late-'50s sunburst Strat\",\"on\":true},{\"order\":2,\"role\":\"amp\",\"name\":\"Fender Super Reverb\",\"on\":true,\"settingNotes\":\"His live settings (GW 1989): vol ~5, treble 10, mid 10, bass ~4, bright on, reverb ~3\"},{\"order\":3,\"role\":\"amp\",\"name\":\"Fender Twin Reverb\",\"on\":true}],\"notes\":\"Claim confidence: late-'50s sunburst Strat on Strong Persuader, 0.85 (Cray + GW; they disagree on the year); Super Reverb + Twin studio pairing, 0.65 (GW 1989, stated as his studio practice, not specific to this song); knob settings are his live ones, 0.5 as a studio reference. Character: clean, glassy, bright Strat with a little amp edge and spring reverb. part_id provisional.\"},\"playback\":{\"family\":\"clean\",\"gain\":4,\"bass\":4,\"mid\":7,\"treble\":7.5,\"presence\":6.5,\"tightness\":6,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.75,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Robert Cray: 1989 Guitar World interview (GW archive, Bill Milkowski)\",\"url\":\"https://www.guitarworld.com/gw-archive/robert-cray-discusses-albert-collins-gear-and-his-new-album-1989-guitar-world-interview\",\"published\":\"1989-01\",\"kind\":\"interview\",\"note\":\"A '57 sunburst Strat is pictured on the Strong Persuader cover. In the studio he uses a Super Reverb with a Twin Reverb; live, two Super Reverbs with volume about 5, treble and middle 10, bass about 4, bright switch on, reverb about 3.\"},{\"title\":\"Robert Cray: a retrospective interview (Guitar International)\",\"url\":\"https://guitarinternational.com/2010/12/05/robert-cray-a-retrospective-interview/\",\"published\":\"2010-12-05\",\"kind\":\"interview\",\"note\":\"Cray: he had just found a '58 Strat with a maple neck and sunburst body, 'the one I used on the Strong Persuader album'.\"}],\"disagreements\":\"Strat year: '57 (GW caption) vs '58 maple neck (Cray). Amps are his studio practice c.1989, not specific to this song. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"for-your-love\",\"song_key\":\"the-yardbirds--for-your-love\",\"scout_run\":\"toneB-2026-12-01T01:26Z\",\"tuning_link\":null,\"part_id\":\"gtr-clapton-dreja\",\"section_ids\":[\"Middle break\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Claim confidence: guitars only on the up-tempo middle break, played by Clapton and Dreja, 0.85 (Uncut + Strange Brew); their guitars and amps on this session aren't documented in the sources checked. Character: driving, mid-'60s British R&B rhythm, lightly driven. The famous intro is harpsichord, not guitar, which matters for tabs. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":4,\"bass\":4.5,\"mid\":6,\"treble\":6.5,\"presence\":6,\"tightness\":5.5,\"compression\":4,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":1},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The Yardbirds' For Your Love: the hit that drove out Eric Clapton (Uncut, Tom Pinnock)\",\"url\":\"https://www.uncut.co.uk/features/the-yardbirds-for-your-love-the-hit-that-drove-out-eric-clapton-and-ushered-in-jeff-beck-157220/\",\"published\":\"2026-11-28\",\"kind\":\"journalism\",\"note\":\"Performers: Relf, McCarty, Clapton (guitar), Dreja (guitar), Ron Prentice (bowed bass), Brian Auger (harpsichord), Denny Piercy (bongos). Recorded at IBC Studios, London, released 5 March 1965.\"},{\"title\":\"For Your Love: The Inside Story (The Strange Brew)\",\"url\":\"https://thestrangebrew.co.uk/for-your-love/\",\"kind\":\"journalism\",\"note\":\"Recorded at IBC on 1 February 1965. Most of the track is Relf, McCarty, bowed bass, bongos and harpsichord; Clapton and Dreja play only on the middle break.\"}],\"disagreements\":\"Gear unknown; nulls rather than guesses.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"maggie-may\",\"song_key\":\"rod-stewart--maggie-may\",\"scout_run\":\"toneB-2026-12-01T01:26Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-acoustic-quittenton\",\"section_ids\":[\"Intro\",\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Claim confidence: Quittenton on the acoustic rhythm, 0.85 (MusicRadar + uDiscover); the short classical guitar intro is tied to Quittenton, 0.7 (MusicRadar). Guitar models not documented. Character: bright, strummed steel-string driving the track. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5,\"mid\":5,\"treble\":6.5,\"presence\":6,\"tightness\":5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0.5},\"confidence\":0.7,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The story of Maggie May (MusicRadar, Michael Leonard)\",\"url\":\"https://www.musicradar.com/news/an-uncredited-mandolin-player-a-bass-drum-played-with-a-stick-and-rod-stewarts-finest-solo-hour-the-story-of-maggie-may\",\"published\":\"2023-03-13\",\"kind\":\"journalism\",\"note\":\"Recorded April 1971 at Morgan Sound, North London. Personnel: Ronnie Wood (Zemaitis electric) and Martin Quittenton (12-strings, acoustics; co-writer, partly for the classical guitar intro). McLagan: the basic track was bass, organ, vocals, acoustic guitar and drums, and Woody overdubbed the electric guitar afterwards. Ray Jackson's mandolin was the last overdub.\"},{\"title\":\"Maggie May: Rod Stewart's epic trek to No.1 (uDiscover Music)\",\"url\":\"https://www.udiscovermusic.com/stories/rod-stewart-maggie-may-song/\",\"kind\":\"journalism\",\"note\":\"Studio line-up: Ronnie Wood on electric guitar, bass and 12-string; Martin Quittenton on acoustic guitar; McLagan on organ; Waller on drums; Ray Jackson on mandolin.\"}],\"disagreements\":\"Models unknown.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"maggie-may\",\"song_key\":\"rod-stewart--maggie-may\",\"scout_run\":\"toneB-2026-12-01T01:26Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-12string\",\"section_ids\":[\"Verse\",\"Chorus\"],\"rig\":{\"guitar\":\"12-string acoustic (model unknown)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Player disputed: Quittenton (MusicRadar) vs Wood (uDiscover), 0.5 each. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4.5,\"mid\":5,\"treble\":7,\"presence\":6.5,\"tightness\":5,\"compression\":4.5,\"chorus\":0.5,\"delay\":0,\"reverb\":2.5,\"loFi\":0.5},\"confidence\":0.5,\"status\":\"contested\",\"sources\":[{\"title\":\"The story of Maggie May (MusicRadar, Michael Leonard)\",\"url\":\"https://www.musicradar.com/news/an-uncredited-mandolin-player-a-bass-drum-played-with-a-stick-and-rod-stewarts-finest-solo-hour-the-story-of-maggie-may\",\"published\":\"2023-03-13\",\"kind\":\"journalism\",\"note\":\"Recorded April 1971 at Morgan Sound, North London. Personnel: Ronnie Wood (Zemaitis electric) and Martin Quittenton (12-strings, acoustics; co-writer, partly for the classical guitar intro). McLagan: the basic track was bass, organ, vocals, acoustic guitar and drums, and Woody overdubbed the electric guitar afterwards. Ray Jackson's mandolin was the last overdub.\"},{\"title\":\"Maggie May: Rod Stewart's epic trek to No.1 (uDiscover Music)\",\"url\":\"https://www.udiscovermusic.com/stories/rod-stewart-maggie-may-song/\",\"kind\":\"journalism\",\"note\":\"Studio line-up: Ronnie Wood on electric guitar, bass and 12-string; Martin Quittenton on acoustic guitar; McLagan on organ; Waller on drums; Ray Jackson on mandolin.\"}],\"disagreements\":\"Who played the 12-string: MusicRadar credits Quittenton, uDiscover credits Wood.\"}\n{\"type\":\"song_tone\",\"era\":\"album\",\"song_slug\":\"maggie-may\",\"song_key\":\"rod-stewart--maggie-may\",\"scout_run\":\"toneB-2026-12-01T01:26Z\",\"tuning_link\":\"STD\",\"part_id\":\"gtr-wood-electric\",\"section_ids\":[\"Solo\",\"Fills\"],\"rig\":{\"guitar\":\"Zemaitis electric\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Zemaitis electric\",\"on\":true}],\"notes\":\"Claim confidence: Wood overdubbed the electric after the basic track, 0.8 (McLagan via MusicRadar, and uDiscover); Zemaitis, 0.65 (MusicRadar only); amp unknown. Character: warm, lightly overdriven early-'70s lead. part_id provisional.\"},\"playback\":{\"family\":\"crunch\",\"gain\":5,\"bass\":5,\"mid\":6.5,\"treble\":5.5,\"presence\":5.5,\"tightness\":5,\"compression\":4.5,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0.5},\"confidence\":0.65,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The story of Maggie May (MusicRadar, Michael Leonard)\",\"url\":\"https://www.musicradar.com/news/an-uncredited-mandolin-player-a-bass-drum-played-with-a-stick-and-rod-stewarts-finest-solo-hour-the-story-of-maggie-may\",\"published\":\"2023-03-13\",\"kind\":\"journalism\",\"note\":\"Recorded April 1971 at Morgan Sound, North London. Personnel: Ronnie Wood (Zemaitis electric) and Martin Quittenton (12-strings, acoustics; co-writer, partly for the classical guitar intro). McLagan: the basic track was bass, organ, vocals, acoustic guitar and drums, and Woody overdubbed the electric guitar afterwards. Ray Jackson's mandolin was the last overdub.\"},{\"title\":\"Maggie May: Rod Stewart's epic trek to No.1 (uDiscover Music)\",\"url\":\"https://www.udiscovermusic.com/stories/rod-stewart-maggie-may-song/\",\"kind\":\"journalism\",\"note\":\"Studio line-up: Ronnie Wood on electric guitar, bass and 12-string; Martin Quittenton on acoustic guitar; McLagan on organ; Waller on drums; Ray Jackson on mandolin.\"}],\"disagreements\":\"Amp unknown. Playback is our starting point.\"}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-01T01:46Z\",\"era\":\"other\",\"song_slug\":\"greensleeves\",\"song_key\":\"traditional--greensleeves\",\"tuning_link\":\"STD\",\"part_id\":\"acoustic\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Traditional English tune (broadside registered 1580); no single reference recording, so no recording rig exists to research. Early sources are lute books (Ballet's MS Lute Book, Thysius lute book), so a plucked, unamplified fingerstyle sound is the historically grounded default. Guitar type left null: nylon classical or steel acoustic both common in modern arrangements. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4.5,\"mid\":5.5,\"treble\":5,\"presence\":4,\"tightness\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.45,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Greensleeves (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Greensleeves\",\"kind\":\"journalism\",\"note\":\"Traditional English folk song; broadside registered September 1580; tune appears in late-16th/early-17th-century lute manuscripts. Melody fits romanesca / passamezzo antico grounds.\"},{\"title\":\"fret² playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Unamplified fingerstyle acoustic, light room. Our starting point, not taken from any recording.\"}],\"disagreements\":\"No canonical recording. Rig is null by design; playback is our generic fingerstyle starting point. If the app's chart follows a specific arrangement, re-research against that recording.\"}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-01T01:46Z\",\"era\":\"other\",\"song_slug\":\"house-of-the-rising-sun\",\"song_key\":\"traditional--house-of-the-rising-sun\",\"tuning_link\":\"STD\",\"part_id\":\"acoustic\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Steel-string acoustic (folk versions)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Steel-string acoustic (folk versions)\",\"on\":true}],\"notes\":\"Traditional American folk song. Recorded by Guthrie (1941), Josh White (1942), Lead Belly (1944/48); Dave Van Ronk's arrangement (descending half-step bass) was the basis of Dylan's 1962 debut-album version and, per Van Ronk, of the Animals' hit. The folk lineage is solo voice with acoustic guitar; specific guitar models, strings and mics for those sessions are not sourced, so left null. The Animals' electric version (Hilton Valentine, Gretsch, Vox organ) is a separate key, the-animals--house-of-the-rising-sun, already in pending. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5.5,\"mid\":5.5,\"treble\":5,\"presence\":4.5,\"tightness\":5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The House of the Rising Sun (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/House_of_the_Rising_Sun\",\"kind\":\"journalism\",\"note\":\"Folk recordings by Guthrie, White, Lead Belly; Van Ronk arrangement with chromatic descending bass; Dylan recorded it late 1961 for his debut LP after learning it from Van Ronk. Animals' 1964 version: Valentine on Gretsch electric, 6/8 vs the 4/4 of most earlier versions.\"},{\"title\":\"fret² playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Flatpicked/fingerpicked steel-string acoustic, dry. Our starting point.\"}],\"disagreements\":\"Which arrangement the 'Traditional' chart follows is unknown. If it is in 6/8 with the arpeggiated Am figure, it is effectively the Animals arrangement and should use that key's electric tone rows instead.\"}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-01T01:46Z\",\"era\":\"other\",\"song_slug\":\"malague-a\",\"song_key\":\"traditional--malague-a\",\"tuning_link\":\"STD\",\"part_id\":\"acoustic\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Flamenco (nylon-string) guitar\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Flamenco (nylon-string) guitar\",\"on\":true}],\"notes\":\"Ambiguous title: Ernesto Lecuona's 'Malagueña' (Suite Andalucía, 1933, written for piano) draws on centuries-old Spanish folk malagueñas. Sabicas's flamenco guitar adaptation on Sabicas Vol. 2 (Elektra, 1957) is credited with making it a guitar standard; later guitar versions include José Feliciano (1969) and Roy Clark. Flamenco/nylon guitar is the grounded default; specific instrument, strings and recording chain not sourced. part_id provisional.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4,\"mid\":6,\"treble\":6,\"presence\":5.5,\"tightness\":6,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Malagueña (song) (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Malague%C3%B1a_(song)\",\"kind\":\"journalism\",\"note\":\"Lecuona composition, originally piano; themes from Spanish folk malagueñas; Sabicas adapted it for flamenco guitar on Sabicas Vol. 2 (1957), influential in making it a guitar standard (marked citation needed). Feliciano and Roy Clark versions noted.\"},{\"title\":\"Malagueña (disambiguation, Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Malague%C3%B1a\",\"kind\":\"journalism\",\"note\":\"Separates Lecuona's song from the flamenco palo malagueñas.\"},{\"title\":\"fret² playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Bright, percussive nylon flamenco voice, short room. Our starting point.\"}],\"disagreements\":\"Artist 'Traditional' may mean the folk malagueña figure (E Phrygian) beginners learn, or Lecuona's piece; lane metadata does not say. Sabicas claim is citation-needed on Wikipedia.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"riff\", \"section_ids\": [\"Intro\", \"Verse\"], \"rig\": {\"guitar\": \"1969 Fender Competition Mustang (stock single-coils at the time) or modded 1965 Jaguar (DiMarzio humbuckers); which body on this song is not sourced\", \"pickup\": null, \"volume\": null, \"amp\": \"Vox AC30 likely (best-supported clean amp on Nevermind); Mesa/Boogie and Fender Bassman also used on the album\", \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 1, \"role\": \"guitar\", \"name\": \"Fender Mustang or Jaguar (unconfirmed which)\", \"on\": true}, {\"order\": 2, \"role\": \"chorus\", \"name\": \"Electro-Harmonix Small Clone\", \"on\": true, \"settingNotes\": \"No sourced settings. Our chorus knob is a starting point.\"}, {\"order\": 3, \"role\": \"dist\", \"name\": \"Boss DS-1\", \"on\": false, \"settingNotes\": \"Not heard on the subdued intro/verse layer; on/off not stated by a source.\"}, {\"order\": 4, \"role\": \"amp\", \"name\": \"Vox AC30 (likely)\", \"on\": true}], \"notes\": \"Claim confidence: Small Clone on the watery verse/intro tone 0.9 (Vig via Guitar World; Wikipedia ties it to verses and pre-choruses); amp = AC30 0.65; guitar body 0.5. Riffology says the part was double-tracked; see the 'high' rows. The fret² chart has no separate pre-chorus, so the pre-chorus is assumed to sit inside Verse.\"}, \"playback\": {\"family\": \"clean\", \"gain\": 3, \"bass\": 5, \"mid\": 5.5, \"treble\": 6, \"presence\": 5, \"tightness\": 5, \"compression\": 3, \"chorus\": 7, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.86, \"status\": \"verified\", \"sources\": [{\"title\": \"Kurt Cobain's guitars, amps & pedals: the definitive guide (Guitar World, Chris Gill; reprint of Aug 1997 feature)\", \"url\": \"https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide\", \"published\": \"2021-02-17\", \"kind\": \"interview\", \"note\": \"Butch Vig: Mesa/Boogie, Fender Bassman and Vox AC30 used on Nevermind; Vig preferred amp distortion but let Cobain use the DS-1 he considered central to his tone; Small Clone used liberally and makes the watery sound on Come As You Are. Big Muff through Bassman was Lithium, not this song.\"}, {\"title\": \"Come as You Are (Nirvana song) (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)\", \"kind\": \"journalism\", \"note\": \"Recorded at Sound City, May 1991. Small Clone gives the watery tone during the verses and pre-choruses; the first verse is subdued and the song reaches full volume at the chorus (A to C5 progression). Solo cut in two takes; Vig calls it a melodic part based on the vocal melody.\"}, {\"title\": \"The Humble Gear Used By Kurt Cobain on Nirvana's Nevermind (Guitar.com, Justin Beckner)\", \"url\": \"https://guitar.com/features/artist-rigs/the-humble-gear-used-by-kurt-cobain-on-nirvana-nevermind/\", \"published\": \"2024-01-09\", \"kind\": \"journalism\", \"note\": \"Main studio guitars: 1969 Competition Mustang (stock at the time; Hot Rails humbucker and Tune-O-Matic added after Nevermind, early 1992) and a modded 1965 Jaguar with DiMarzio humbuckers. Repeats Vig's Small Clone credit; says the AC30 was used for most clean parts.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Clean amp with deep, moderate-rate chorus. Our starting point, not a quoted setting.\"}], \"disagreements\": \"Verified status covers the Small Clone on this layer only. Amp (AC30 vs Mesa vs Bassman) and guitar body are needs-review. Tuning: chart uses HALF (matches recordings.ts); some player forums say the album is a whole step down, which no gear source here confirms, so left as is.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"riff\", \"section_ids\": [\"Chorus\"], \"rig\": {\"guitar\": \"1969 Fender Competition Mustang (stock single-coils at the time) or modded 1965 Jaguar (DiMarzio humbuckers); which body on this song is not sourced\", \"pickup\": null, \"volume\": null, \"amp\": null, \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 1, \"role\": \"guitar\", \"name\": \"Fender Mustang or Jaguar (unconfirmed which)\", \"on\": true}, {\"order\": 2, \"role\": \"chorus\", \"name\": \"Electro-Harmonix Small Clone\", \"on\": false, \"settingNotes\": \"Sources tie it to verses/pre-choruses; whether it stays on in the chorus is not stated.\"}, {\"order\": 3, \"role\": \"dist\", \"name\": \"Boss DS-1 or amp distortion\", \"on\": true, \"settingNotes\": \"Inferred from the full-volume chorus; no source names the drive used on this section.\"}], \"notes\": \"Wikipedia says the song reaches full volume at the chorus (A to C5 power chords) after the subdued verse, Nirvana's usual quiet/loud shift. No interview names the chorus drive. Claim confidence: louder/dirtier than the verse 0.7; DS-1 specifically 0.45. Note the fret² chart's Chorus section repeats the main riff rather than the chorus power chords, so this row assumes the section means the record's chorus.\"}, \"playback\": {\"family\": \"crunch\", \"gain\": 5.5, \"bass\": 5, \"mid\": 5.5, \"treble\": 6, \"presence\": 5.5, \"tightness\": 5, \"compression\": 3, \"chorus\": 3, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.6, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Come as You Are (Nirvana song) (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)\", \"kind\": \"journalism\", \"note\": \"Recorded at Sound City, May 1991. Small Clone gives the watery tone during the verses and pre-choruses; the first verse is subdued and the song reaches full volume at the chorus (A to C5 progression). Solo cut in two takes; Vig calls it a melodic part based on the vocal melody.\"}, {\"title\": \"Kurt Cobain's guitars, amps & pedals: the definitive guide (Guitar World, Chris Gill; reprint of Aug 1997 feature)\", \"url\": \"https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide\", \"published\": \"2021-02-17\", \"kind\": \"interview\", \"note\": \"Butch Vig: Mesa/Boogie, Fender Bassman and Vox AC30 used on Nevermind; Vig preferred amp distortion but let Cobain use the DS-1 he considered central to his tone; Small Clone used liberally and makes the watery sound on Come As You Are. Big Muff through Bassman was Lithium, not this song.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Mid-gain crunch, a little chorus kept for continuity. Our starting point.\"}], \"disagreements\": \"Chorus drive source (DS-1 vs amp) and whether the Small Clone stays on are unsourced. Chart section content (riff) does not match the record's chorus chords.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"riff\", \"section_ids\": [\"Bridge\", \"Outro\"], \"rig\": {\"guitar\": \"1969 Fender Competition Mustang (stock single-coils at the time) or modded 1965 Jaguar (DiMarzio humbuckers); which body on this song is not sourced\", \"pickup\": null, \"volume\": null, \"amp\": \"Same clean platform as the verse (assumed)\", \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 1, \"role\": \"guitar\", \"name\": \"Fender Mustang or Jaguar (unconfirmed which)\", \"on\": true}, {\"order\": 2, \"role\": \"chorus\", \"name\": \"Electro-Harmonix Small Clone\", \"on\": true}, {\"order\": 3, \"role\": \"amp\", \"name\": \"Clean amp (AC30 likely)\", \"on\": true}], \"notes\": \"Chart plays the main riff here, which on the record carries the watery chorus. Record structure for 'Bridge' is unclear (the record has a melodic solo over the riff, recorded in two takes; its tone is not sourced). Claim confidence 0.55.\"}, \"playback\": {\"family\": \"clean\", \"gain\": 3.5, \"bass\": 5, \"mid\": 5.5, \"treble\": 6, \"presence\": 5, \"tightness\": 5, \"compression\": 3, \"chorus\": 6.5, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.55, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Come as You Are (Nirvana song) (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)\", \"kind\": \"journalism\", \"note\": \"Recorded at Sound City, May 1991. Small Clone gives the watery tone during the verses and pre-choruses; the first verse is subdued and the song reaches full volume at the chorus (A to C5 progression). Solo cut in two takes; Vig calls it a melodic part based on the vocal melody.\"}, {\"title\": \"Kurt Cobain's guitars, amps & pedals: the definitive guide (Guitar World, Chris Gill; reprint of Aug 1997 feature)\", \"url\": \"https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide\", \"published\": \"2021-02-17\", \"kind\": \"interview\", \"note\": \"Butch Vig: Mesa/Boogie, Fender Bassman and Vox AC30 used on Nevermind; Vig preferred amp distortion but let Cobain use the DS-1 he considered central to his tone; Small Clone used liberally and makes the watery sound on Come As You Are. Big Muff through Bassman was Lithium, not this song.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Verse patch with slightly more gain. Our starting point.\"}], \"disagreements\": \"Which record section the chart's Bridge maps to is unclear; solo tone (any drive under the Small Clone) unsourced.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"high\", \"section_ids\": [\"Intro\"], \"rig\": {\"guitar\": null, \"pickup\": null, \"volume\": null, \"amp\": \"Same watery clean platform (assumed)\", \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 2, \"role\": \"chorus\", \"name\": \"Electro-Harmonix Small Clone\", \"on\": true}, {\"order\": 3, \"role\": \"amp\", \"name\": \"Clean amp\", \"on\": true}], \"notes\": \"Riffology says the watery part was double-tracked; a doubled riff is the best-supported reading of a second intro guitar. Note the record opens with Cobain's riff unaccompanied for about eight seconds (Wikipedia), so a double may enter after the first bars. Claim confidence 0.55.\"}, \"playback\": {\"family\": \"clean\", \"gain\": 2.5, \"bass\": 4.5, \"mid\": 5, \"treble\": 6.5, \"presence\": 5, \"tightness\": 5, \"compression\": 3, \"chorus\": 6, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.55, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Nevermind by Nirvana: The Complete Story (Riffology, Neil Johnson)\", \"url\": \"https://riffology.co/posts/the-making-of-nevermind-by-nirvana/\", \"published\": \"2024-08-30\", \"kind\": \"journalism\", \"note\": \"Amps at Sound City: Mesa Boogie, Fender Bassman, Vox AC30, a Marshall on a few things. Come as You Are: the watery guitar is a Small Clone, then double-tracked. Secondary summary; treat as a lead, not an independent primary.\"}, {\"title\": \"Come as You Are (Nirvana song) (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)\", \"kind\": \"journalism\", \"note\": \"Recorded at Sound City, May 1991. Small Clone gives the watery tone during the verses and pre-choruses; the first verse is subdued and the song reaches full volume at the chorus (A to C5 progression). Solo cut in two takes; Vig calls it a melodic part based on the vocal melody.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Slightly thinner clean chorus to sit beside the main riff. Our starting point.\"}], \"disagreements\": \"Double-tracking claim is from a secondary summary only.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"high\", \"section_ids\": [\"Verse\", \"Bridge\", \"Outro\"], \"rig\": {\"guitar\": null, \"pickup\": null, \"volume\": null, \"amp\": \"Same clean platform (assumed)\", \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 2, \"role\": \"chorus\", \"name\": \"Electro-Harmonix Small Clone\", \"on\": true}, {\"order\": 3, \"role\": \"amp\", \"name\": \"Clean amp\", \"on\": true}], \"notes\": \"The chart's higher line is not documented in any source read; keeping the verse platform is our assumption. Claim confidence 0.45.\"}, \"playback\": {\"family\": \"clean\", \"gain\": 3, \"bass\": 4.5, \"mid\": 5, \"treble\": 6.5, \"presence\": 5, \"tightness\": 5, \"compression\": 3, \"chorus\": 6, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.45, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Kurt Cobain's guitars, amps & pedals: the definitive guide (Guitar World, Chris Gill; reprint of Aug 1997 feature)\", \"url\": \"https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide\", \"published\": \"2021-02-17\", \"kind\": \"interview\", \"note\": \"Butch Vig: Mesa/Boogie, Fender Bassman and Vox AC30 used on Nevermind; Vig preferred amp distortion but let Cobain use the DS-1 he considered central to his tone; Small Clone used liberally and makes the watery sound on Come As You Are. Big Muff through Bassman was Lithium, not this song.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Clean chorus, brighter than the riff track. Our starting point.\"}], \"disagreements\": \"Unsourced part; may not exist as a separate guitar on the record.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"album\", \"song_slug\": \"come-as-you-are\", \"song_key\": \"nirvana--come-as-you-are\", \"tuning_link\": \"HALF\", \"part_id\": \"high\", \"section_ids\": [\"Chorus\"], \"rig\": {\"guitar\": null, \"pickup\": null, \"volume\": null, \"amp\": null, \"cab\": null, \"mic\": null, \"chain\": [{\"order\": 1, \"role\": \"dist\", \"name\": \"Boss DS-1 or amp distortion\", \"on\": true, \"settingNotes\": \"Inferred, not sourced.\"}], \"notes\": \"Follows the riff track's chorus: the record goes to full volume here (Wikipedia). Claim confidence 0.45.\"}, \"playback\": {\"family\": \"crunch\", \"gain\": 5, \"bass\": 4.5, \"mid\": 5.5, \"treble\": 6.5, \"presence\": 5.5, \"tightness\": 5, \"compression\": 3, \"chorus\": 3, \"delay\": 0, \"reverb\": 2, \"loFi\": 0}, \"confidence\": 0.45, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Come as You Are (Nirvana song) (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Come_as_You_Are_(Nirvana_song)\", \"kind\": \"journalism\", \"note\": \"Recorded at Sound City, May 1991. Small Clone gives the watery tone during the verses and pre-choruses; the first verse is subdued and the song reaches full volume at the chorus (A to C5 progression). Solo cut in two takes; Vig calls it a melodic part based on the vocal melody.\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Crunch a touch brighter than the riff track. Our starting point.\"}], \"disagreements\": \"Drive and pedal state unsourced.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"other\", \"song_slug\": \"danny-boy\", \"song_key\": \"traditional--danny-boy\", \"tuning_link\": \"STD\", \"part_id\": \"acoustic\", \"section_ids\": [\"*\"], \"rig\": {\"guitar\": null, \"pickup\": null, \"volume\": null, \"amp\": null, \"cab\": null, \"mic\": null, \"chain\": [], \"notes\": \"Song/air with no single reference guitar recording: Weatherly's 1913 words on the traditional Londonderry Air, first recorded by Ernestine Schumann-Heink (vocal). Guitar versions exist (Clapton's 1992 instrumental, Eva Cassidy's acoustic) but nothing ties the lane entry to one, so no rig is claimed. Guitar type null: solo fingerstyle on nylon or steel are both common. part_id provisional.\"}, \"playback\": {\"family\": \"acoustic\", \"gain\": 0, \"bass\": 5, \"mid\": 5, \"treble\": 4.5, \"presence\": 4, \"tightness\": 5, \"compression\": 2, \"chorus\": 0, \"delay\": 0, \"reverb\": 3.5, \"loFi\": 0}, \"confidence\": 0.45, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Danny Boy (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Danny_Boy\", \"kind\": \"journalism\", \"note\": \"Weatherly lyrics (1910) set to the Irish Londonderry Air in 1913; melody collected by Jane Ross of Limavady in the mid-19th century (Petrie 1855). Recorded in many styles: vocal/orchestral (Schumann-Heink 1917, Glenn Miller 1940, Bing Crosby), Eric Clapton instrumental (1992 bonus track), Eva Cassidy acoustic (2002), Johnny Cash (American IV, 2002).\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Warm, slow fingerstyle acoustic with a bit more room for sustained melody notes. Our starting point, not taken from any recording.\"}], \"disagreements\": \"Arrangement unknown: lane entry (lane 3, tier 2) has no arrangement hint, and lane 6 carries separate keys (traditional--danny-boy-fingerstyle, traditional--londonderry-air-danny-boy-fingerstyle). If the chart follows Clapton's electric instrumental, re-research against that recording with an electric row; rig is null by design.\"}\n{\"type\": \"song_tone\", \"scout_run\": \"toneB-2026-12-01T02:05Z\", \"era\": \"other\", \"song_slug\": \"shenandoah\", \"song_key\": \"traditional--shenandoah\", \"tuning_link\": \"STD\", \"part_id\": \"acoustic\", \"section_ids\": [\"*\"], \"rig\": {\"guitar\": null, \"pickup\": null, \"volume\": null, \"amp\": null, \"cab\": null, \"mic\": null, \"chain\": [], \"notes\": \"Traditional folk song/shanty with no canonical recording; widely recorded across folk, choral, piano, jazz guitar and rock versions. No guitar recording is tied to the lane entry, so the rig is null. Solo acoustic accompaniment or fingerstyle melody is the common guitar setting. part_id provisional.\"}, \"playback\": {\"family\": \"acoustic\", \"gain\": 0, \"bass\": 5, \"mid\": 5, \"treble\": 5, \"presence\": 4.5, \"tightness\": 5, \"compression\": 2, \"chorus\": 0, \"delay\": 0, \"reverb\": 3, \"loFi\": 0}, \"confidence\": 0.45, \"status\": \"needs-review\", \"sources\": [{\"title\": \"Oh Shenandoah (Wikipedia)\", \"url\": \"https://en.wikipedia.org/wiki/Oh_Shenandoah\", \"kind\": \"journalism\", \"note\": \"American folk song of unknown origin, early 19th century (Roud 324); river song turned sea shanty, no set lyrics. Notable recordings range from Paul Robeson (1936) and Pete Seeger (Folkways, 1958) to Tennessee Ernie Ford (1959), Keith Jarrett (solo piano, 1998), Bill Frisell (Good Dog, Happy Man, 1999), Springsteen's Seeger Sessions (2006) and Tom Waits with Keith Richards (2013).\"}, {\"title\": \"fret² playback starting point\", \"url\": \"https://github.com/Cristian8281/fret2\", \"kind\": \"our-setting\", \"note\": \"Steel or nylon acoustic, gentle fingerpicking, moderate room. Our starting point.\"}], \"disagreements\": \"Arrangement unknown: lane 1 entry (tier 2) gives no hint; lane 6 has separate keys for traditional--oh-shenandoah-fingerstyle and bill-frisell--shenandoah (Frisell's version is electric with effects and should get its own rows). Rig null by design.\"}\n";
/** Dec 4 tone rows whose part ids match the chart. The older batch used part_id "acoustic", which this catalog does not have. */
var TONE_BATCH_D_NDJSON = "{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-04T18:45Z\",\"era\":\"other\",\"song_slug\":\"greensleeves\",\"song_key\":\"traditional--greensleeves\",\"tuning_link\":\"STD\",\"part_id\":\"bass\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Traditional English tune (broadside registered 1580); no single reference recording, so no recording rig exists to research. Early sources are lute books (Ballet's MS Lute Book, Thysius lute book), so a plucked, unamplified fingerstyle sound is the historically grounded default. Guitar type left null: nylon classical or steel acoustic both common in modern arrangements. Keyed to the fret\\u00b2 chart track \\\"bass\\\" (one root per bar, played on a 6-string guitar, not a bass guitar; written for fret\\u00b2, not a historical part). Playback leans warmer than the melody so the roots sit under it. Re-check 2026-12-04: part id matches the live chart track 'bass' (chart: E minor, 6/8, 72 BPM, strains A and B). The live main row uses part_id 'acoustic', which tone-batch-c's part filter skips, so this row is what gives the chart a tone. No reference recording exists; sources still fit, playback unchanged.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5.5,\"mid\":5,\"treble\":4,\"presence\":3.5,\"tightness\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":2.5,\"loFi\":0},\"confidence\":0.45,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Greensleeves (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Greensleeves\",\"kind\":\"journalism\",\"note\":\"Traditional English folk song; broadside registered September 1580; tune appears in late-16th/early-17th-century lute manuscripts. Melody fits romanesca / passamezzo antico grounds.\"},{\"title\":\"Verse Miscellanies Online: ballads index ('Greensleeves')\",\"url\":\"https://versemiscellaniesonline.bodleian.ox.ac.uk/glossaries-and-indexes/ballads/\",\"kind\":\"journalism\",\"note\":\"Bodleian scholarly index: Richard Jones licensed the now-lost 'newe northern Dittye of ye Ladye Greene Sleves' on 3 September 1580; musical settings include William Ballet's MS Lute Book, two-lute treble-and-ground settings, Cutting's lute arrangement, a cittern setting and Het Luitboek van Thysius. Independent of Wikipedia; confirms the history only, no recording rig.\"},{\"title\":\"fret\\u00b2 playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Unamplified fingerstyle acoustic, light room. Our starting point (playback layer only), not taken from any recording.\"},{\"title\":\"fret\\u00b2 chart: traditional.ts on main\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/traditional.ts\",\"kind\":\"our-setting\",\"note\":\"Chart track ids used for part_id; both tracks set tone 'acoustic'.\"}],\"disagreements\":\"No canonical recording, so there is no rig to verify; every rig field is null by design and nothing here is a verified rig claim. Playback is our generic fingerstyle starting point. History claims (1580 registration, lute-book sources) check out against Wikipedia and the Bodleian index. If the app's chart is ever tied to a specific recorded arrangement, re-research against that recording.\",\"note\":\"re-check of live row (tone-batch-c, part_id 'acoustic'): live ingest skips that row because the Greensleeves chart has no 'acoustic' track, so it never reaches users; re-keyed to chart track 'bass'. History claims confirmed with a second source (Bodleian); kept needs-review 0.45; playback unchanged\",\"recheck\":true}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-04T18:45Z\",\"era\":\"other\",\"song_slug\":\"greensleeves\",\"song_key\":\"traditional--greensleeves\",\"tuning_link\":\"STD\",\"part_id\":\"melody\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":null,\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[],\"notes\":\"Traditional English tune (broadside registered 1580); no single reference recording, so no recording rig exists to research. Early sources are lute books (Ballet's MS Lute Book, Thysius lute book), so a plucked, unamplified fingerstyle sound is the historically grounded default. Guitar type left null: nylon classical or steel acoustic both common in modern arrangements. Keyed to the fret\\u00b2 chart track \\\"melody\\\" (Melody, sections Strain A / Strain B; [\\\"*\\\"] covers both). Re-check 2026-12-04: part id matches the live chart track 'melody' (chart: E minor, 6/8, 72 BPM, strains A and B). The live main row uses part_id 'acoustic', which tone-batch-c's part filter skips, so this row is what gives the chart a tone. No reference recording exists; sources still fit, playback unchanged.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":4.5,\"mid\":5.5,\"treble\":5,\"presence\":4,\"tightness\":5,\"compression\":2,\"chorus\":0,\"delay\":0,\"reverb\":3,\"loFi\":0},\"confidence\":0.45,\"status\":\"needs-review\",\"sources\":[{\"title\":\"Greensleeves (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/Greensleeves\",\"kind\":\"journalism\",\"note\":\"Traditional English folk song; broadside registered September 1580; tune appears in late-16th/early-17th-century lute manuscripts. Melody fits romanesca / passamezzo antico grounds.\"},{\"title\":\"Verse Miscellanies Online: ballads index ('Greensleeves')\",\"url\":\"https://versemiscellaniesonline.bodleian.ox.ac.uk/glossaries-and-indexes/ballads/\",\"kind\":\"journalism\",\"note\":\"Bodleian scholarly index: Richard Jones licensed the now-lost 'newe northern Dittye of ye Ladye Greene Sleves' on 3 September 1580; musical settings include William Ballet's MS Lute Book, two-lute treble-and-ground settings, Cutting's lute arrangement, a cittern setting and Het Luitboek van Thysius. Independent of Wikipedia; confirms the history only, no recording rig.\"},{\"title\":\"fret\\u00b2 playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Unamplified fingerstyle acoustic, light room. Our starting point (playback layer only), not taken from any recording.\"},{\"title\":\"fret\\u00b2 chart: traditional.ts on main\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/traditional.ts\",\"kind\":\"our-setting\",\"note\":\"Chart track ids used for part_id; both tracks set tone 'acoustic'.\"}],\"disagreements\":\"No canonical recording, so there is no rig to verify; every rig field is null by design and nothing here is a verified rig claim. Playback is our generic fingerstyle starting point. History claims (1580 registration, lute-book sources) check out against Wikipedia and the Bodleian index. If the app's chart is ever tied to a specific recorded arrangement, re-research against that recording.\",\"note\":\"re-check of live row (tone-batch-c, part_id 'acoustic'): live ingest skips that row because the Greensleeves chart has no 'acoustic' track, so it never reaches users; re-keyed to chart track 'melody'. History claims confirmed with a second source (Bodleian); kept needs-review 0.45; playback unchanged\",\"recheck\":true}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-04T18:45Z\",\"era\":\"other\",\"song_slug\":\"house-of-the-rising-sun\",\"song_key\":\"traditional--house-of-the-rising-sun\",\"tuning_link\":\"STD\",\"part_id\":\"blocks\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Steel-string acoustic (generic folk default, not tied to one recording)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Steel-string acoustic (generic folk default)\",\"on\":true}],\"notes\":\"Traditional American folk song. Oldest known recording Clarence Ashley and Gwen Foster (Vocalion, 1933; Folkways dates it 1934); later recordings by Guthrie (1941), Josh White (1942), Lead Belly (1944/48); Dave Van Ronk's arrangement (descending half-step bass) was the basis of Dylan's 1962 debut-album version and, per Van Ronk, of the Animals' hit. The folk lineage is solo voice with acoustic guitar; specific guitar models, strings and mics for those sessions are not sourced, so left null. The steel-string acoustic is a generic default for the folk lineage, not a sourced rig fact for any one recording. The Animals' electric version (Hilton Valentine, Gretsch, Vox organ) is a separate key, the-animals--house-of-the-rising-sun, already in pending. Keyed to the fret\\u00b2 chart track \\\"blocks\\\" (Block chords, muted by default; held 6-string shapes incl. full F barre). Strummed/held chords get a touch more compression and less room than the fingerpicked track. Re-check 2026-12-04: part id matches the live chart track 'blocks' (chart: A minor, 6/8, 80 BPM, p-i-m-a-m-i arpeggio). The live main row uses part_id 'acoustic', which tone-batch-c skips. The chart's 6/8 Am-C-D-F-E arpeggio is the Animals' 1964 layout; it stays an acoustic patch because the chart sets tone 'acoustic' and credits the fingerstyle as written for fret\\u00b2.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5.5,\"mid\":5.5,\"treble\":5.5,\"presence\":4.5,\"tightness\":5,\"compression\":3.5,\"chorus\":0,\"delay\":0,\"reverb\":1.5,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The House of the Rising Sun (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/House_of_the_Rising_Sun\",\"kind\":\"journalism\",\"note\":\"Folk recordings by Guthrie, White, Lead Belly; Van Ronk arrangement with chromatic descending bass; Dylan recorded it late 1961 for his debut LP after learning it from Van Ronk. Animals' 1964 version: Valentine on Gretsch electric, 6/8 vs the 4/4 of most earlier versions.\"},{\"title\":\"Lead Belly: Song by Song - House of the Rising Sun (Smithsonian Folkways)\",\"url\":\"https://smithsonianfolkways.tumblr.com/post/111179609543/lead-belly-song-by-song-house-of-the-rising-sun\",\"kind\":\"journalism\",\"note\":\"Jeff Place (Lead Belly collection liner notes): Lead Belly recorded it in 1944 and 1948; Lomax version from Georgia Turner (1937); Ashley and Foster recorded it for Vocalion (dated 1934 here, 1933 in Wikipedia/DAHR); Van Ronk said Dylan used his version; the Animals took it to number one in 1964. No guitar or recording-chain detail.\"},{\"title\":\"fret\\u00b2 playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Flatpicked/fingerpicked steel-string acoustic, dry. Our starting point.\"},{\"title\":\"fret\\u00b2 chart: traditional.ts on main\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/traditional.ts\",\"kind\":\"our-setting\",\"note\":\"Chart track ids used for part_id; both tracks set tone 'acoustic'.\"}],\"disagreements\":\"The fret\\u00b2 chart is 6/8 in A minor with a p-i-m-a-m-i fingerstyle arpeggio (Am C D F E), licensed CC BY-SA as traditional changes. That pattern resembles the Animals' arranged feel, but the chart is acoustic and not a transcription of that record, so the acoustic folk default stays. If the chart is ever retitled as the Animals version, use the-animals--house-of-the-rising-sun electric rows instead. Wikipedia gives the Animals' version as 6/8 against the 4/4 of most earlier versions (incl. Van Ronk's), so the chart's meter follows the Animals' arranged feel even though its tone is acoustic. Ashley/Foster date differs by source (1933 vs 1934). No recording rig is claimed as verified. For the record's electric tone use the-animals--house-of-the-rising-sun rows (Valentine's Gretsch Tennessean into a Selmer Selectortone, per Valentine to Tom Guerra: https://tomguerra.com/tom-guerra-interviews-hilton-valentine/, 0.82).\",\"note\":\"re-check of live row (tone-batch-c, part_id 'acoustic'): live ingest skips that row because the chart has no 'acoustic' track; re-keyed to chart track 'blocks'. History claims confirmed (Wikipedia + Smithsonian Folkways); added the 1933 Ashley/Foster recording; guitar relabelled as a generic default; kept needs-review 0.5; playback unchanged\",\"recheck\":true}\n{\"type\":\"song_tone\",\"scout_run\":\"toneB-2026-12-04T18:45Z\",\"era\":\"other\",\"song_slug\":\"house-of-the-rising-sun\",\"song_key\":\"traditional--house-of-the-rising-sun\",\"tuning_link\":\"STD\",\"part_id\":\"finger\",\"section_ids\":[\"*\"],\"rig\":{\"guitar\":\"Steel-string acoustic (generic folk default, not tied to one recording)\",\"pickup\":null,\"volume\":null,\"amp\":null,\"cab\":null,\"mic\":null,\"chain\":[{\"order\":1,\"role\":\"guitar\",\"name\":\"Steel-string acoustic (generic folk default)\",\"on\":true}],\"notes\":\"Traditional American folk song. Oldest known recording Clarence Ashley and Gwen Foster (Vocalion, 1933; Folkways dates it 1934); later recordings by Guthrie (1941), Josh White (1942), Lead Belly (1944/48); Dave Van Ronk's arrangement (descending half-step bass) was the basis of Dylan's 1962 debut-album version and, per Van Ronk, of the Animals' hit. The folk lineage is solo voice with acoustic guitar; specific guitar models, strings and mics for those sessions are not sourced, so left null. The steel-string acoustic is a generic default for the folk lineage, not a sourced rig fact for any one recording. The Animals' electric version (Hilton Valentine, Gretsch, Vox organ) is a separate key, the-animals--house-of-the-rising-sun, already in pending. Keyed to the fret\\u00b2 chart track \\\"finger\\\" (Fingerstyle, sections Verse / Verse again). Re-check 2026-12-04: part id matches the live chart track 'finger' (chart: A minor, 6/8, 80 BPM, p-i-m-a-m-i arpeggio). The live main row uses part_id 'acoustic', which tone-batch-c skips. The chart's 6/8 Am-C-D-F-E arpeggio is the Animals' 1964 layout; it stays an acoustic patch because the chart sets tone 'acoustic' and credits the fingerstyle as written for fret\\u00b2.\"},\"playback\":{\"family\":\"acoustic\",\"gain\":0,\"bass\":5.5,\"mid\":5.5,\"treble\":5,\"presence\":4.5,\"tightness\":5,\"compression\":3,\"chorus\":0,\"delay\":0,\"reverb\":2,\"loFi\":0},\"confidence\":0.5,\"status\":\"needs-review\",\"sources\":[{\"title\":\"The House of the Rising Sun (Wikipedia)\",\"url\":\"https://en.wikipedia.org/wiki/House_of_the_Rising_Sun\",\"kind\":\"journalism\",\"note\":\"Folk recordings by Guthrie, White, Lead Belly; Van Ronk arrangement with chromatic descending bass; Dylan recorded it late 1961 for his debut LP after learning it from Van Ronk. Animals' 1964 version: Valentine on Gretsch electric, 6/8 vs the 4/4 of most earlier versions.\"},{\"title\":\"Lead Belly: Song by Song - House of the Rising Sun (Smithsonian Folkways)\",\"url\":\"https://smithsonianfolkways.tumblr.com/post/111179609543/lead-belly-song-by-song-house-of-the-rising-sun\",\"kind\":\"journalism\",\"note\":\"Jeff Place (Lead Belly collection liner notes): Lead Belly recorded it in 1944 and 1948; Lomax version from Georgia Turner (1937); Ashley and Foster recorded it for Vocalion (dated 1934 here, 1933 in Wikipedia/DAHR); Van Ronk said Dylan used his version; the Animals took it to number one in 1964. No guitar or recording-chain detail.\"},{\"title\":\"fret\\u00b2 playback starting point\",\"url\":\"https://github.com/Cristian8281/fret2\",\"kind\":\"our-setting\",\"note\":\"Flatpicked/fingerpicked steel-string acoustic, dry. Our starting point.\"},{\"title\":\"fret\\u00b2 chart: traditional.ts on main\",\"url\":\"https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/traditional.ts\",\"kind\":\"our-setting\",\"note\":\"Chart track ids used for part_id; both tracks set tone 'acoustic'.\"}],\"disagreements\":\"The fret\\u00b2 chart is 6/8 in A minor with a p-i-m-a-m-i fingerstyle arpeggio (Am C D F E), licensed CC BY-SA as traditional changes. That pattern resembles the Animals' arranged feel, but the chart is acoustic and not a transcription of that record, so the acoustic folk default stays. If the chart is ever retitled as the Animals version, use the-animals--house-of-the-rising-sun electric rows instead. Wikipedia gives the Animals' version as 6/8 against the 4/4 of most earlier versions (incl. Van Ronk's), so the chart's meter follows the Animals' arranged feel even though its tone is acoustic. Ashley/Foster date differs by source (1933 vs 1934). No recording rig is claimed as verified. For the record's electric tone use the-animals--house-of-the-rising-sun rows (Valentine's Gretsch Tennessean into a Selmer Selectortone, per Valentine to Tom Guerra: https://tomguerra.com/tom-guerra-interviews-hilton-valentine/, 0.82).\",\"note\":\"re-check of live row (tone-batch-c, part_id 'acoustic'): live ingest skips that row because the chart has no 'acoustic' track; re-keyed to chart track 'finger'. History claims confirmed (Wikipedia + Smithsonian Folkways); added the 1933 Ashley/Foster recording; guitar relabelled as a generic default; kept needs-review 0.5; playback unchanged\",\"recheck\":true}";
var EVERLONG_SOURCE = {
	title: "The guitar gear used on Foo Fighters' The Colour and the Shape",
	url: "https://guitar.com/features/artist-rigs/the-guitar-gear-used-on-the-foo-fighters-the-colour-and-the-shape/",
	published: "2025-11-06",
	kind: "journalism",
	note: "Earnie Bailey's session notes: Grohl tracked most of the album through a Fender ToneMaster. Song-by-song pedal use was not confirmed."
};
var BACK_RHYTHM_SOURCE = {
	title: "The gear used by Angus Young and Malcolm Young on AC/DC's Back in Black",
	url: "https://guitar.com/features/artist-rigs/the-gear-used-by-angus-young-malcolm-young-on-ac-dc-back-in-black/",
	published: "2023-10-05",
	kind: "journalism",
	note: "Malcolm's Jet Firebird into a Super Bass; Angus's SG into Super Lead and JTM50, with the SVDS in the studio."
};
var BACK_MALCOLM_SOURCE = {
	title: "Malcolm Young's guitar gear",
	url: "https://www.guitarworld.com/features/malcolm-youngs-guitar-gear-how-the-acdc-great-perfected-high-voltage-rock-n-roll-tone",
	published: "2020-08-26",
	kind: "journalism",
	note: "Bridge Filter'Tron, tone controls bypassed. The printed bass/mid/treble ballpark is the magazine's, not a quoted Malcolm setting."
};
function row(partial) {
	return {
		type: "song_tone",
		era: partial.era ?? "album",
		...partial
	};
}
var BUILT_IN_TONES = [
	row({
		song_slug: "everlong",
		part_id: "rhythm",
		section_ids: ["Intro", "Quiet bridge"],
		tuning_link: "DROP_D",
		rig: {
			guitar: "Humbucker or mini-humbucker studio guitar. A Trini Lopez is the best-supported Grohl guitar of this era, not proven on this song.",
			amp: "Fender ToneMaster-style clean platform, volume rolled back",
			chain: [
				{
					order: 1,
					role: "guitar",
					name: "Studio humbucker guitar",
					on: true
				},
				{
					order: 2,
					role: "amp",
					name: "ToneMaster-style clean",
					on: true,
					settingNotes: "Little or no dirt"
				},
				{
					order: 3,
					role: "reverb",
					name: "Small room",
					on: true
				}
			],
			notes: "Album amp is sourced. The dull, quieter intro is judged by ear."
		},
		playback: {
			family: "clean",
			gain: 2.5,
			bass: 5,
			mid: 6,
			treble: 4.5,
			compression: 4,
			reverb: 2,
			delay: 0,
			chorus: 0,
			loFi: 4
		},
		confidence: .62,
		status: "needs-review",
		sources: [EVERLONG_SOURCE],
		disagreements: "Exact guitar is unproven. How much of the dull intro is the amp, the guitar volume, or the mix is not settled."
	}),
	row({
		song_slug: "everlong",
		part_id: "rhythm",
		section_ids: [
			"Verse 1",
			"Verse 2",
			"Verse 3",
			"Interlude",
			"Interlude 2",
			"Pre-chorus",
			"Pre-chorus 2"
		],
		tuning_link: "DROP_D",
		rig: {
			guitar: "Same studio guitar as the intro",
			amp: "ToneMaster with more gain, mid-forward, not a scooped modern amp",
			chain: [
				{
					order: 1,
					role: "guitar",
					name: "Studio humbucker guitar",
					on: true
				},
				{
					order: 2,
					role: "od",
					name: "Light overdrive, only if the clean channel cannot get there",
					on: false
				},
				{
					order: 3,
					role: "amp",
					name: "ToneMaster-style crunch",
					on: true
				}
			]
		},
		playback: {
			family: "crunch",
			gain: 5,
			bass: 5,
			mid: 6.5,
			treble: 5.5,
			presence: 5,
			compression: 2,
			reverb: 2,
			loFi: 0,
			chorus: 0,
			delay: 0
		},
		confidence: .7,
		status: "needs-review",
		sources: [EVERLONG_SOURCE],
		disagreements: "A Rat in front of the amp is possible and not confirmed on this song."
	}),
	row({
		song_slug: "everlong",
		part_id: "rhythm",
		section_ids: [
			"Chorus",
			"Chorus 2",
			"Final chorus",
			"Outro"
		],
		tuning_link: "DROP_D",
		rig: {
			guitar: "Same studio guitar, volume up",
			amp: "Same mid-forward stack, more saturation",
			chain: [{
				order: 1,
				role: "guitar",
				name: "Studio humbucker guitar",
				on: true
			}, {
				order: 2,
				role: "amp",
				name: "ToneMaster-style crunch",
				on: true
			}]
		},
		playback: {
			family: "crunch",
			gain: 6,
			bass: 5,
			mid: 6.5,
			treble: 6,
			presence: 5.5,
			reverb: 2,
			chorus: 0,
			delay: 0,
			loFi: 0
		},
		confidence: .68,
		status: "needs-review",
		sources: [EVERLONG_SOURCE]
	}),
	row({
		song_slug: "everlong",
		part_id: "lead",
		section_ids: ["Intro"],
		tuning_link: "DROP_D",
		rig: {
			amp: "Same amp family, more drive, sitting behind the clean figure",
			chain: [{
				order: 1,
				role: "amp",
				name: "ToneMaster-style crunch",
				on: true
			}]
		},
		playback: {
			family: "crunch",
			gain: 6,
			bass: 4.5,
			mid: 6,
			treble: 6,
			loFi: 2,
			reverb: 1,
			chorus: 0,
			delay: 0
		},
		confidence: .55,
		status: "needs-review",
		sources: [EVERLONG_SOURCE]
	}),
	row({
		song_slug: "everlong",
		part_id: "lead",
		section_ids: [
			"Verse 1",
			"Verse 2",
			"Verse 3",
			"Interlude",
			"Interlude 2",
			"Pre-chorus",
			"Pre-chorus 2",
			"Chorus",
			"Chorus 2",
			"Final chorus",
			"Outro"
		],
		tuning_link: "DROP_D",
		rig: {
			amp: "Mid-forward rock amp, not a metal stack",
			chain: [{
				order: 1,
				role: "amp",
				name: "ToneMaster-style crunch",
				on: true
			}]
		},
		playback: {
			family: "crunch",
			gain: 6.5,
			bass: 4.5,
			mid: 6,
			treble: 6.5,
			presence: 6,
			delay: 1,
			reverb: 2,
			chorus: 0,
			loFi: 0
		},
		confidence: .68,
		status: "needs-review",
		sources: [EVERLONG_SOURCE]
	}),
	row({
		song_slug: "everlong",
		part_id: "lead",
		section_ids: ["Quiet bridge"],
		tuning_link: "DROP_D",
		rig: {
			amp: "Almost clean, then the part builds back toward the chorus",
			chain: [{
				order: 1,
				role: "amp",
				name: "ToneMaster-style clean",
				on: true
			}]
		},
		playback: {
			family: "clean",
			gain: 3,
			bass: 5,
			mid: 6,
			treble: 5,
			loFi: 3,
			reverb: 2,
			chorus: 0,
			delay: 0
		},
		confidence: .6,
		status: "needs-review",
		sources: [EVERLONG_SOURCE],
		disagreements: "The quiet drop and the rebuild share one section, so this patch starts clean rather than ramping inside the section."
	}),
	row({
		song_slug: "back-in-black",
		part_id: "rhythm",
		section_ids: ["*"],
		tuning_link: "STD",
		rig: {
			guitar: "1963 Gretsch Jet Firebird, bridge Filter'Tron",
			amp: "1971 Marshall Super Bass",
			cab: "Marshall 4x12, G12-65",
			chain: [
				{
					order: 1,
					role: "guitar",
					name: "Gretsch Jet Firebird",
					on: true
				},
				{
					order: 2,
					role: "amp",
					name: "Marshall Super Bass",
					on: true
				},
				{
					order: 3,
					role: "cab",
					name: "Marshall 4x12",
					on: true
				}
			],
			notes: "No wireless and no pedals of note. Malcolm did not use the SVDS."
		},
		playback: {
			family: "crunch",
			gain: 5.5,
			bass: 3.5,
			mid: 4,
			treble: 7,
			presence: 6,
			compression: 1,
			chorus: 0,
			delay: 0,
			reverb: 1
		},
		confidence: .8,
		status: "needs-review",
		sources: [BACK_RHYTHM_SOURCE, BACK_MALCOLM_SOURCE],
		disagreements: "Gear identity is well sourced. The knob numbers are our starting point, eased from a magazine ballpark, not a quoted Malcolm setting."
	}),
	row({
		song_slug: "back-in-black",
		part_id: "lead",
		section_ids: ["*"],
		tuning_link: "STD",
		rig: {
			guitar: "1967 or 1971 Gibson SG, bridge pickup",
			amp: "Marshall 1959 Super Lead and/or JTM50",
			cab: "Marshall 4x12, G12-65",
			chain: [
				{
					order: 1,
					role: "guitar",
					name: "Gibson SG",
					on: true
				},
				{
					order: 2,
					role: "wireless",
					name: "Schaffer-Vega Diversity System",
					on: true,
					settingNotes: "Treated here as a little compression, not a modern dry wireless."
				},
				{
					order: 3,
					role: "amp",
					name: "Marshall Super Lead",
					on: true
				}
			]
		},
		playback: {
			family: "crunch",
			gain: 6.5,
			bass: 4,
			mid: 6.5,
			treble: 6.5,
			presence: 7,
			compression: 3,
			delay: 0,
			reverb: 1.5,
			chorus: 0
		},
		confidence: .72,
		status: "needs-review",
		sources: [BACK_RHYTHM_SOURCE],
		disagreements: "Which SG played which overdub is not settled. Playback knobs are ours."
	})
];
/** The Stairway outro has no sourced rig. Electric crunch so it does not stay on the acoustic track tone. */
var STAIRWAY_OUTRO = {
	type: "song_tone",
	song_slug: "stairway-to-heaven",
	part_id: "gtr",
	section_ids: ["Outro"],
	era: "album",
	tuning_link: "STD",
	rig: {
		chain: [],
		notes: "The record's final section is electric. No source in this batch names the guitar or the amp, so no rig is cited."
	},
	playback: {
		family: "crunch",
		gain: 6.5,
		bass: 5,
		mid: 6,
		treble: 6.5,
		presence: 6,
		compression: 2,
		chorus: 0,
		delay: 1,
		reverb: 2,
		loFi: 0
	},
	confidence: .4,
	status: "needs-review",
	sources: [{
		title: "fret² starting point",
		url: "https://github.com/Cristian8281/fret2/blob/main/src/lib/fretforge/song-tone.ts",
		kind: "our-setting",
		note: "No sourced rig for this section. The patch is an electric crunch so the outro does not play the acoustic track tone. Knob values are ours."
	}],
	disagreements: "No guitar or amp is claimed for the outro."
};
var chainRoleSchema = _enum([
	"guitar",
	"wah",
	"od",
	"dist",
	"fuzz",
	"chorus",
	"flanger",
	"delay",
	"reverb",
	"comp",
	"gate",
	"wireless",
	"amp",
	"cab",
	"mic",
	"other"
]);
var songToneSchema = object({
	type: literal("song_tone"),
	song_slug: string().min(1),
	part_id: string().min(1),
	section_ids: array(string().min(1)).min(1),
	era: _enum([
		"album",
		"live",
		"acoustic",
		"other"
	]),
	tuning_link: string().min(1).optional(),
	rig: object({
		guitar: string().optional(),
		pickup: string().optional(),
		volume: string().optional(),
		amp: string().optional(),
		cab: string().optional(),
		mic: string().optional(),
		chain: array(object({
			order: number(),
			role: chainRoleSchema,
			name: string().min(1),
			on: boolean(),
			settings: record(string(), number()).optional(),
			settingNotes: string().optional()
		})),
		notes: string().optional()
	}),
	playback: object({
		family: _enum([
			"acoustic",
			"clean",
			"crunch",
			"high-gain",
			"fuzz"
		]),
		gain: number(),
		bass: number(),
		mid: number(),
		treble: number(),
		presence: number().optional(),
		tightness: number().optional(),
		compression: number().optional(),
		chorus: number().optional(),
		delay: number().optional(),
		reverb: number().optional(),
		loFi: number().optional(),
		irId: string().optional(),
		namId: string().optional()
	}),
	confidence: number().min(0).max(1),
	status: _enum([
		"verified",
		"partly-verified",
		"needs-review",
		"contested"
	]),
	sources: array(object({
		title: string().min(1),
		url: url(),
		published: string().optional(),
		kind: _enum([
			"interview",
			"rig-rundown",
			"tech-notes",
			"journalism",
			"open-capture",
			"our-setting"
		]),
		note: string().optional()
	})),
	disagreements: string().optional()
});
function dropNulls(value) {
	if (Array.isArray(value)) return value.map(dropNulls);
	if (value && typeof value === "object") {
		const out = {};
		for (const [key, item] of Object.entries(value)) {
			if (item === null) continue;
			out[key] = dropNulls(item);
		}
		return out;
	}
	return value;
}
function toneRowKey(row) {
	return `${row.song_slug}|${row.part_id}|${[...row.section_ids].sort().join(",")}`;
}
/** Later rows replace an earlier row with the same song, part, and sections. An identical row is left in place. */
function mergeSongTones(existing, incoming) {
	const rows = [...existing];
	const index = new Map(rows.map((row, at) => [toneRowKey(row), at]));
	let added = 0;
	let updated = 0;
	let unchanged = 0;
	for (const row of incoming) {
		const key = toneRowKey(row);
		const at = index.get(key);
		if (at == null) {
			index.set(key, rows.length);
			rows.push(row);
			added += 1;
			continue;
		}
		if (JSON.stringify(rows[at]) === JSON.stringify(row)) {
			unchanged += 1;
			continue;
		}
		rows[at] = row;
		updated += 1;
	}
	return {
		rows,
		added,
		updated,
		unchanged
	};
}
/** Accepts SongTone ndjson. Extra scout fields and nulls are ignored. Rows for songs we do not chart are skipped. */
function ingestSongToneNdjson(text, knownSlugs, partsBySlug) {
	const accepted = [];
	const skipped = [];
	text.split(/\r?\n/).forEach((line, index) => {
		const trimmed = line.trim();
		if (!trimmed) return;
		let json;
		try {
			json = JSON.parse(trimmed);
		} catch {
			skipped.push({
				line: index + 1,
				message: "Line is not JSON"
			});
			return;
		}
		const parsed = songToneSchema.safeParse(dropNulls(json));
		if (!parsed.success) {
			const slug = json && typeof json === "object" && "song_slug" in json ? String(json.song_slug ?? "") : void 0;
			skipped.push({
				line: index + 1,
				slug,
				message: parsed.error.issues.map((issue) => issue.message).join("; ")
			});
			return;
		}
		if (!knownSlugs.has(parsed.data.song_slug)) {
			skipped.push({
				line: index + 1,
				slug: parsed.data.song_slug,
				message: "No chart for this slug"
			});
			return;
		}
		const parts = partsBySlug?.get(parsed.data.song_slug);
		if (parts && !parts.has(parsed.data.part_id)) {
			skipped.push({
				line: index + 1,
				slug: parsed.data.song_slug,
				message: `No part ${parsed.data.part_id} on this chart`
			});
			return;
		}
		accepted.push(parsed.data);
	});
	return {
		accepted,
		skipped
	};
}
var catalogSlugs = new Set(CHECKED.map((song) => song.slug));
var catalogParts = new Map(CHECKED.map((song) => [song.slug, new Set(song.tracks.map((track) => track.id))]));
var TONE_BATCH_A = ingestSongToneNdjson(TONE_BATCH_A_NDJSON, catalogSlugs);
var TONE_BATCH_B = ingestSongToneNdjson(TONE_BATCH_B_NDJSON, catalogSlugs);
var TONE_BATCH_C = ingestSongToneNdjson(TONE_BATCH_C_NDJSON, catalogSlugs, catalogParts);
var TONE_BATCH_D = ingestSongToneNdjson(TONE_BATCH_D_NDJSON, catalogSlugs, catalogParts);
var mergedTones = mergeSongTones(BUILT_IN_TONES, [
	...TONE_BATCH_A.accepted,
	...TONE_BATCH_B.accepted,
	...TONE_BATCH_C.accepted,
	...TONE_BATCH_D.accepted
]);
var SONG_TONES = mergedTones.rows.some((row) => toneRowKey(row) === toneRowKey(STAIRWAY_OUTRO)) ? mergedTones.rows : [...mergedTones.rows, STAIRWAY_OUTRO];
function songHasResearch(slug) {
	return SONG_TONES.some((row) => row.song_slug === slug);
}
function songToneFor(slug, partId, sectionName) {
	const rows = SONG_TONES.filter((row) => row.song_slug === slug && row.part_id === partId);
	return rows.find((row) => row.section_ids.includes(sectionName)) ?? rows.find((row) => row.section_ids.includes("*"));
}
function patchForChoice(choice) {
	if (choice === "acoustic") return {
		family: "acoustic",
		gain: 2,
		bass: 5,
		mid: 5,
		treble: 6,
		presence: 4,
		compression: 1,
		chorus: 0,
		delay: 0,
		reverb: 3,
		loFi: 0
	};
	if (choice === "clean") return {
		family: "clean",
		gain: 3,
		bass: 5,
		mid: 5,
		treble: 6,
		presence: 5,
		compression: 2,
		chorus: 0,
		delay: 1,
		reverb: 2,
		loFi: 0
	};
	return {
		family: "high-gain",
		gain: 8,
		bass: 4,
		mid: 5,
		treble: 6,
		presence: 6,
		compression: 3,
		chorus: 0,
		delay: 0,
		reverb: 1,
		loFi: 0,
		tightness: 6
	};
}
function mergePatch(base, edit) {
	return edit ? {
		...base,
		...edit
	} : base;
}
function TabPage() {
	const { slug } = Route$1.useParams();
	const { v, title: searchTitle, artist: searchArtist, mbid, tone: searchTone } = Route$1.useSearch();
	const { user } = useAccount();
	const catalogHit = getBySlug(slug);
	const [tab, setTab] = (0, import_react.useState)(catalogHit);
	const engine = (0, import_react.useRef)(new TabPlayerEngine());
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [speed, setSpeed] = (0, import_react.useState)(100);
	const [col, setCol] = (0, import_react.useState)(-1);
	const [loop, setLoop] = (0, import_react.useState)(false);
	const [trackIndex, setTrackIndex] = (0, import_react.useState)(0);
	const [fav, setFav] = (0, import_react.useState)(false);
	const [legend, setLegend] = (0, import_react.useState)(false);
	const [wiki, setWiki] = (0, import_react.useState)([]);
	const [drafting, setDrafting] = (0, import_react.useState)(false);
	const [sectionIndex, setSectionIndex] = (0, import_react.useState)(null);
	const [solo, setSolo] = (0, import_react.useState)(null);
	const [muted, setMuted] = (0, import_react.useState)([]);
	const [tones] = (0, import_react.useState)({});
	const [toneMode, setToneMode] = (0, import_react.useState)("original");
	const [knobEdit, setKnobEdit] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("tab");
	const [countIn, setCountIn] = (0, import_react.useState)(false);
	const [countBeat, setCountBeat] = (0, import_react.useState)(null);
	const [metronome, setMetronome] = (0, import_react.useState)(false);
	const [clicks, setClicks] = (0, import_react.useState)(0);
	const counting = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		const checked = catalogHit ?? getBySlug(slug);
		const stored = findTab(slug);
		const byName = searchTitle ? findUserSong(searchTitle, searchArtist ?? "") : void 0;
		const userTab = stored?.source === "user" ? stored : byName;
		const next = (v ? getVersion(v)?.tab : void 0) ?? checked ?? userTab ?? (stored?.source === "catalog" ? stored : void 0);
		const e = engine.current;
		e.onTick = (head) => {
			setCol(head.colIndex);
			setSectionIndex((prev) => {
				if (prev !== head.sectionIndex) setKnobEdit(null);
				return head.sectionIndex;
			});
			if (!e.playing) setPlaying(false);
		};
		if (next) {
			setTab(next);
			setDrafting(false);
			setWiki(versionsFor(next.title, next.artist));
			setSpeed(100);
			const defaultTone = songHasResearch(next.slug) ? "original" : next.tracks[0] ? trackTone(next, next.tracks[0]) : "clean";
			setToneMode(searchTone ?? defaultTone);
			setKnobEdit(null);
			setFav(loadFavorites().includes(next.id));
			setSectionIndex(null);
			setMuted(next.tracks.flatMap((track, i) => track.muted ? [i] : []));
			if (next.source !== "generated") pushRecent(next.id);
			return () => {
				cancel = true;
				e.stop();
			};
		}
		setTab(void 0);
		setDrafting(true);
		const params = new URLSearchParams({ title: searchTitle || slug.replace(/-/g, " ") });
		if (searchArtist) params.set("artist", searchArtist);
		if (mbid) params.set("mbid", mbid);
		fetch(withPreviewPrefix(`/api/chart?slug=${encodeURIComponent(slug)}`)).then((res) => res.ok ? res.json() : null).then((body) => {
			if (cancel) return null;
			if (body?.tab) return body;
			return fetch(withPreviewPrefix(`/api/draft?${params}`)).then((res) => res.ok ? res.json() : null);
		}).then((body) => {
			if (cancel || !body?.tab) return;
			setTab(body.tab);
			setSpeed(100);
			setSectionIndex(null);
			setDrafting(false);
		}).catch(() => {
			if (!cancel) setDrafting(false);
		});
		return () => {
			cancel = true;
			e.stop();
		};
	}, [
		slug,
		catalogHit,
		v,
		searchTitle,
		searchArtist,
		mbid,
		searchTone
	]);
	const tempoNow = Math.round((tab?.bpm ?? 100) * speed / 100);
	const countBeats = tab?.timeSig[0] || 4;
	(0, import_react.useEffect)(() => {
		if (!metronome) return;
		let beat = 0;
		let timer = 0;
		const tick = () => {
			if (!counting.current) engine.current.resume().then(() => {
				engine.current.click(beat % countBeats === 0);
				beat += 1;
				setClicks((n) => n + 1);
			});
			timer = window.setTimeout(tick, 6e4 / Math.max(40, tempoNow));
		};
		tick();
		return () => window.clearTimeout(timer);
	}, [
		metronome,
		tempoNow,
		countBeats
	]);
	if (!tab) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageSpinner, { className: "h-24" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: drafting ? "Writing a draft from the preview…" : "Opening the chart…"
		})]
	}) });
	const song = tab;
	const viewTrack = song.tracks[trackIndex];
	const played = {
		...song,
		tracks: song.tracks.map((track, i) => ({
			...track,
			tone: tones[track.id] ?? trackTone(song, track),
			muted: solo !== null ? i !== solo : muted.includes(i)
		}))
	};
	function performed(toneMap, muteList, onlyIndex) {
		return {
			...song,
			tracks: song.tracks.map((track, i) => ({
				...track,
				tone: toneMap[track.id] ?? trackTone(song, track),
				muted: i !== onlyIndex || muteList.includes(i)
			}))
		};
	}
	async function start(next) {
		if (!song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)))) return;
		const tempoPlay = next?.tempo ?? tempoNow;
		const toneMap = next?.tones ?? tones;
		const muteList = next?.muted ?? muted;
		const onlyIndex = next?.trackIndex ?? trackIndex;
		const loopNow = next?.loop ?? loop;
		const modeNow = next?.toneMode ?? toneMode;
		const sectionNow = next?.sectionIndex === void 0 ? sectionIndex : next.sectionIndex;
		const startAt = next?.startCol ?? (col >= 0 ? col : 0);
		const program = performed(toneMap, muteList, onlyIndex);
		globalThis.__fretHeard = program.tracks.filter((track) => !track.muted).map((track) => track.name);
		setPlaying(true);
		await engine.current.play(program, {
			tempo: tempoPlay,
			trackIndex: onlyIndex,
			loop: loopNow,
			sectionIndex: sectionNow,
			startCol: startAt,
			toneMode: modeNow,
			patchFor: (section) => {
				if (modeNow !== "original") return null;
				const part = song.tracks[onlyIndex];
				const name = part?.sections[section]?.name ?? "";
				return mergePatch((part ? songToneFor(song.slug, part.id, name) : void 0)?.playback ?? patchForChoice(part ? trackTone(song, part) : "clean"), null);
			}
		});
		if (!engine.current.playing) setPlaying(false);
	}
	async function togglePlay() {
		if (playing || counting.current) {
			counting.current = false;
			engine.current.stop();
			setPlaying(false);
			setCountBeat(null);
			return;
		}
		if (countIn) {
			counting.current = true;
			await engine.current.resume();
			const wait = 6e4 / Math.max(40, tempoNow);
			for (let i = 0; i < countBeats; i += 1) {
				if (!counting.current) return;
				setCountBeat(countBeats - i);
				engine.current.click(i === 0);
				setClicks((n) => n + 1);
				await new Promise((resolve) => window.setTimeout(resolve, wait));
			}
			if (!counting.current) return;
			counting.current = false;
			setCountBeat(null);
		}
		await start();
	}
	const shown = viewTrack;
	const currentTone = shown ? tones[shown.id] ?? trackTone(song, shown) : "clean";
	const sectionName = shown?.sections[sectionIndex ?? 0]?.name ?? "";
	const research = shown ? songToneFor(song.slug, shown.id, sectionName) : void 0;
	const basePatch = toneMode === "original" ? research?.playback ?? patchForChoice(currentTone) : patchForChoice(toneMode);
	const activePatch = mergePatch(basePatch, knobEdit);
	function editKnob(id, value) {
		const next = {
			...knobEdit ?? {},
			[id]: value
		};
		setKnobEdit(next);
		engine.current.applyLivePatch(mergePatch(basePatch, next));
	}
	function chooseTone(nextMode) {
		setToneMode(nextMode);
		setKnobEdit(null);
		if (playing) start({ toneMode: nextMode });
	}
	function chooseSpeed(nextSpeed) {
		setSpeed(nextSpeed);
		if (playing) start({ tempo: Math.round(song.bpm * nextSpeed / 100) });
	}
	function chooseLoop(nextLoop) {
		setLoop(nextLoop);
		if (playing) start({ loop: nextLoop });
	}
	function muteTrack(index) {
		const next = muted.includes(index) ? muted.filter((n) => n !== index) : [...muted, index];
		setMuted(next);
		if (playing) start({ muted: next });
	}
	function soloTrack(index) {
		setSolo(solo === index ? null : index);
	}
	function chooseView(next) {
		setView(next);
	}
	function selectTrack(index) {
		setTrackIndex(index);
		setSectionIndex(null);
		setCol(0);
		setSolo(index);
		if (playing) start({
			trackIndex: index,
			sectionIndex: null,
			startCol: 0
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber",
						children: tab.genre
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 font-display text-4xl md:text-5xl",
						children: tab.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: tab.artist
					}),
					tab.excerpt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-subtle",
						children: "Excerpt"
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/transcribe",
						search: { q: `${tab.title} ${tab.artist}` },
						className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
						children: "Transcribe"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/workshop",
						search: { id: tab.id },
						className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
						children: "Refine"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4 lg:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Tuning",
						value: formatTuning(viewTrack ? trackTuning(song, viewTrack) : tab.tuning)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Capo",
						value: viewTrack && trackCapo(song, viewTrack) ? `Fret ${trackCapo(song, viewTrack)}` : "None"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToneStrip, {
				patch: activePatch,
				onKnob: editKnob
			}),
			wiki.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 max-w-xl rounded-sm border border-border bg-bg text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-border px-3 py-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-sm uppercase tracking-wide",
						children: "Charts"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/workshop",
						search: { id: tab.id },
						className: "text-xs text-amber no-underline",
						children: "New cut"
					})]
				}), wiki.map((ver, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 border-b border-border px-3 py-1.5 last:border-b-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 shrink-0 font-mono text-[10px] text-subtle",
							children: i === 0 ? "Top" : i + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1 truncate text-fg",
							children: ver.author
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[10px] text-subtle",
								children: [ver.votes, " votes"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-sm border border-border px-2 py-1 text-[10px]",
								onClick: () => setWiki(voteVersion(ver.id).filter((x) => x.songKey === ver.songKey).sort((a, b) => b.votes - a.votes || b.rating - a.rating)),
								children: "Vote"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tab/$slug",
							params: { slug },
							search: { v: ver.id },
							className: "text-[11px] text-amber no-underline",
							children: "Open"
						})
					]
				}, ver.id))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 wood-panel rounded-xl p-3 md:p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerRow, {
					song,
					trackIndex,
					view,
					onView: chooseView,
					fav,
					onFav: () => {
						if (!user) {
							window.location.assign("/login");
							return;
						}
						setFav(toggleFavorite(tab.id).includes(tab.id));
					},
					onEdit: () => {
						localStorage.setItem("fretforge.pending-tab", JSON.stringify(tab));
						window.location.assign(`/submit?title=${encodeURIComponent(tab.title)}&artist=${encodeURIComponent(tab.artist)}&slug=${encodeURIComponent(tab.slug)}`);
					},
					playing,
					onPlay: () => void togglePlay(),
					speed,
					tempo: tempoNow,
					onSpeed: chooseSpeed,
					loop,
					onLoop: chooseLoop,
					tone: toneMode,
					hasResearch: songHasResearch(song.slug),
					onTone: chooseTone,
					muted,
					solo,
					onMuteTrack: muteTrack,
					onSoloTrack: soloTrack,
					onSelectTrack: selectTrack,
					countIn,
					onCountIn: setCountIn,
					countBeat,
					countBeats,
					metronome,
					onMetronome: setMetronome,
					onExport: () => {
						const text = tabToAscii(song, trackIndex);
						const blob = new Blob([text], { type: "text/plain" });
						const url = URL.createObjectURL(blob);
						const link = document.createElement("a");
						link.href = url;
						link.download = `${song.slug}.txt`;
						link.click();
						URL.revokeObjectURL(url);
					},
					onPrint: () => window.print(),
					legend,
					onLegend: setLegend,
					sectionIndex,
					onSection: (index) => {
						setSectionIndex(index);
						setCol(0);
					},
					clicks,
					onAddNote: (text) => {
						const next = {
							...tab,
							comments: [...tab.comments, {
								author: "You",
								text,
								at: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
							}]
						};
						saveUserTab(next);
						setTab(next);
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
						tab: played,
						trackIndex,
						sectionIndex,
						activeCol: col,
						onColClick: setCol,
						notation: view === "staff"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-subtle",
				children: "Plucked string. Not the record."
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
			}) : null
		]
	}) });
}
function ToneStrip({ patch, onKnob }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-sm border border-border px-3 py-3",
		"data-testid": "tone-strip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-sm uppercase",
					children: "Tone"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tone",
					className: "text-[11px] text-muted no-underline",
					children: "Board"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-[11px] text-subtle",
				children: "Playback starting point. Not the artist's knobs."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid gap-2 sm:grid-cols-2",
				children: PLAYBACK_KNOBS.map((knob) => {
					const value = Number(patch[knob.id] ?? 0);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-[11px] text-muted",
						title: knob.label,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-16 shrink-0 whitespace-nowrap",
								children: knob.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								"aria-label": knob.label,
								type: "range",
								min: 0,
								max: 10,
								step: .5,
								value,
								onChange: (event) => onKnob(knob.id, Number(event.target.value)),
								className: "flex-1"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-6 tabular-nums text-fg",
								children: value
							})
						]
					}, knob.id);
				})
			})
		]
	});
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
