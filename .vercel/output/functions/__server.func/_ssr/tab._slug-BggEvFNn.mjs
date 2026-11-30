import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Headphones, a as Timer, b as Download, c as Settings, d as Play, f as Pencil, l as Repeat, n as VolumeX, o as StickyNote, p as Pause, r as Volume2, s as Star, u as Printer, x as ChevronDown, y as Gauge } from "../_libs/lucide-react.mjs";
import { A as withPreviewPrefix, E as toggleFavorite, N as formatTuning, T as saveUserTab, b as findUserSong, c as builtSearchLinks, g as StageSpinner, j as TECH_LEGEND, k as getBySlug, s as Route$1, w as pushRecent, x as loadFavorites, y as findTab } from "./router-BTsRYCH8.mjs";
import { n as AppShell, t as ACCURACY_LABEL } from "./app-shell-pF47a5Rr.mjs";
import { a as voteVersion, i as versionsFor, t as getVersion } from "./community-C1UyU_S5.mjs";
import { n as useAccount } from "./need-account-CEDwIUWD.mjs";
import { i as trackTuning, n as trackCapo, r as trackTone, t as displayTrackName } from "./tracks-CVVVrTyi.mjs";
import { t as TabStaff } from "./tab-staff-C6VSI4dv.mjs";
import { t as TabPlayerEngine } from "./audio-GYSTB4KY.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
import { n as toneForSong } from "./tones-CKdf2vDA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-BggEvFNn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VIEWS = [{
	id: "tab",
	label: "Tab"
}, {
	id: "staff",
	label: "Tab + staff"
}];
var TONES = [
	{
		id: "original",
		label: "Original",
		short: "Orig"
	},
	{
		id: "acoustic",
		label: "Acoustic",
		short: "Ac"
	},
	{
		id: "clean",
		label: "Clean",
		short: "Cl"
	},
	{
		id: "distorted",
		label: "Distorted",
		short: "Distorted"
	}
];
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
								className: "grid h-16 grid-cols-2 overflow-hidden rounded-lg border border-border",
								children: TONES.filter((item) => hasResearch || item.id !== "original").map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": item.label,
									"aria-pressed": tone === item.id,
									onClick: () => onTone(item.id),
									className: tone === item.id ? "flex items-center justify-center bg-amber px-1.5 text-xs text-bg" : "flex items-center justify-center px-1.5 text-xs text-muted",
									children: item.short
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
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: song.accuracy ? ACCURACY_LABEL[song.accuracy] : "Needs review"
					}),
					song.coverage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: song.coverage
					}) : null,
					song.comments.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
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
					})
				]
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
	if (dated) {
		const [year, month, day] = dated.at.split("-");
		return `${month}/${day}/${year.slice(2)}`;
	}
	if (song.accuracy === "verified") return "OK";
	if (song.accuracy === "partly-verified") return "Part";
	return "Review";
}
var EVERLONG_SOURCE = {
	title: "The guitar gear used on Foo Fighters' The Colour and the Shape",
	url: "https://guitar.com/features/artist-rigs/the-guitar-gear-used-on-the-foo-fighters-the-colour-and-the-shape/",
	published: "2025-11-06",
	kind: "journalism",
	note: "Earnie Bailey's session notes: Grohl tracked most of the album through a Fender ToneMaster. Song-by-song pedal use was not confirmed."
};
var VIG_SOURCE = {
	title: "Kurt Cobain's guitars, amps and pedals",
	url: "https://www.guitarworld.com/features/the-definitive-kurt-cobain-gear-guide",
	published: "2021-02-17",
	kind: "interview",
	note: "Butch Vig names the Small Clone on Come As You Are. The Big Muff comment in the same piece is about Lithium."
};
var NEVERMIND_SOURCE = {
	title: "The humble gear used by Kurt Cobain on Nirvana's Nevermind",
	url: "https://guitar.com/features/artist-rigs/the-humble-gear-used-by-kurt-cobain-on-nirvana-nevermind/",
	published: "2024-01-09",
	kind: "journalism",
	note: "Cites Vig: the AC30 covered most of the album's clean parts. The body used on this song is not locked down."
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
var SONG_TONES = [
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
		song_slug: "come-as-you-are",
		part_id: "riff",
		section_ids: [
			"Intro",
			"Verse",
			"Chorus",
			"Bridge",
			"Outro"
		],
		tuning_link: "HALF",
		rig: {
			guitar: "Mustang or Jaguar with a humbucker. Which body is not locked to this song.",
			amp: "Fairly clean. An AC30 is the best-supported clean amp on Nevermind; a Mesa and a Bassman were also in the room.",
			chain: [
				{
					order: 1,
					role: "chorus",
					name: "EHX Small Clone",
					on: true,
					settingNotes: "Depth high, rate moderate. Our chorus knob is not a quoted setting."
				},
				{
					order: 2,
					role: "dist",
					name: "Boss DS-1",
					on: false,
					settingNotes: "Off or barely used on this watery layer."
				},
				{
					order: 3,
					role: "amp",
					name: "Vox AC30, likely",
					on: true
				}
			]
		},
		playback: {
			family: "clean",
			gain: 3,
			bass: 5,
			mid: 5.5,
			treble: 6,
			compression: 3,
			chorus: 7,
			delay: 0,
			reverb: 2,
			loFi: 0
		},
		confidence: .9,
		status: "verified",
		sources: [VIG_SOURCE, NEVERMIND_SOURCE],
		disagreements: "Verified fact is the Small Clone on this song. The amp and the guitar body are less certain and are not claimed as verified."
	}),
	row({
		song_slug: "come-as-you-are",
		part_id: "high",
		section_ids: ["Intro"],
		tuning_link: "HALF",
		rig: {
			amp: "Same watery clean platform, a little thinner",
			chain: [{
				order: 1,
				role: "chorus",
				name: "EHX Small Clone",
				on: true
			}, {
				order: 2,
				role: "amp",
				name: "Clean amp",
				on: true
			}]
		},
		playback: {
			family: "clean",
			gain: 2.5,
			bass: 4.5,
			mid: 5,
			treble: 6.5,
			chorus: 6,
			reverb: 2,
			delay: 0,
			loFi: 0
		},
		confidence: .55,
		status: "needs-review",
		sources: [VIG_SOURCE]
	}),
	row({
		song_slug: "come-as-you-are",
		part_id: "high",
		section_ids: [
			"Verse",
			"Chorus",
			"Bridge",
			"Outro"
		],
		tuning_link: "HALF",
		rig: {
			amp: "Same platform, chorus left on",
			chain: [{
				order: 1,
				role: "chorus",
				name: "EHX Small Clone",
				on: true
			}, {
				order: 2,
				role: "amp",
				name: "Clean amp",
				on: true
			}]
		},
		playback: {
			family: "clean",
			gain: 3,
			bass: 4.5,
			mid: 5,
			treble: 6.5,
			chorus: 6,
			reverb: 2,
			delay: 0,
			loFi: 0
		},
		confidence: .55,
		status: "needs-review",
		sources: [VIG_SOURCE]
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
		confidence: .9,
		status: "verified",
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
		confidence: .88,
		status: "verified",
		sources: [BACK_RHYTHM_SOURCE],
		disagreements: "Which SG played which overdub is not settled. Playback knobs are ours."
	})
];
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
var PLAYBACK_KNOBS = [
	{
		id: "gain",
		label: "Gain"
	},
	{
		id: "bass",
		label: "Bass"
	},
	{
		id: "mid",
		label: "Mid"
	},
	{
		id: "treble",
		label: "Treble"
	},
	{
		id: "chorus",
		label: "Chorus"
	},
	{
		id: "delay",
		label: "Delay"
	},
	{
		id: "reverb",
		label: "Verb"
	},
	{
		id: "loFi",
		label: "Lo-fi"
	}
];
function ScoutFlags({ findings }) {
	if (!findings.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-sm border border-border px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm uppercase",
				children: "Scout flags"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-subtle",
				children: "From the scout feed. These do not change the chart."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-2",
				children: findings.map((finding, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs uppercase text-subtle",
							children: [
								finding.section,
								" · bar ",
								finding.bar
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-fg",
							children: finding.verdict
						}),
						finding.suggestion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: finding.suggestion
						}) : null
					]
				}, `${finding.tab_ref}-${finding.bar}-${i}`))
			})
		]
	});
}
function useSongDirectory(title, artist, mbid) {
	const [links, setLinks] = (0, import_react.useState)(() => builtSearchLinks(title, artist));
	const [findings, setFindings] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setLinks(builtSearchLinks(title, artist));
		const params = new URLSearchParams({
			title,
			artist
		});
		if (mbid) params.set("mbid", mbid);
		const ctrl = new AbortController();
		fetch(withPreviewPrefix(`/api/tab-links?${params}`), { signal: ctrl.signal }).then((res) => res.ok ? res.json() : null).then((body) => {
			if (!body) return;
			if (body.links?.length) setLinks(body.links);
			setFindings(body.findings ?? []);
		}).catch(() => void 0);
		return () => ctrl.abort();
	}, [
		title,
		artist,
		mbid
	]);
	return {
		links,
		findings
	};
}
function TabPage() {
	const { slug } = Route$1.useParams();
	const { v, title: searchTitle, artist: searchArtist, mbid } = Route$1.useSearch();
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
			setToneMode(songHasResearch(next.slug) ? "original" : next.tracks[0] ? trackTone(next, next.tracks[0]) : "clean");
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
		fetch(withPreviewPrefix(`/api/draft?${params}`)).then((res) => res.ok ? res.json() : null).then((body) => {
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
		mbid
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-subtle",
						children: [
							tab.accuracy ? ACCURACY_LABEL[tab.accuracy] : "Needs review",
							tab.excerpt ? " · Excerpt" : "",
							tab.coverage ? ` · ${tab.coverage}` : ""
						]
					})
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
				title: tab.title,
				artist: tab.artist,
				genre: tab.genre,
				sectionName,
				research,
				patch: activePatch,
				mode: toneMode,
				onKnob: editKnob
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SongExtras, {
				title: tab.title,
				artist: tab.artist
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
function SongExtras({ title, artist }) {
	const { findings } = useSongDirectory(title, artist);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoutFlags, { findings });
}
function ToneStrip({ title, artist, genre, sectionName, research, patch, mode, onKnob }) {
	const guess = toneForSong(title, artist, genre);
	const rig = research?.rig;
	const chain = rig?.chain.filter((item) => item.on).map((item) => item.name) ?? guess.chain;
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
			mode === "original" && research ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-fg",
					children: [sectionName || "Song", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-subtle",
						children: [
							" · ",
							Math.round(research.confidence * 100),
							"% · ",
							ACCURACY_LABEL[research.status === "contested" ? "needs-review" : research.status]
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: [rig?.guitar, rig?.amp].filter(Boolean).join(" · ") || "Researched rig"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[11px] text-subtle",
					children: chain.join(" → ")
				}),
				research.sources.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid gap-1",
					children: research.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: source.url,
							className: "text-amber",
							target: "_blank",
							rel: "noreferrer",
							children: source.title
						}), source.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-subtle",
							children: [" · ", source.note]
						}) : null]
					}, source.url))
				}) : null,
				research.disagreements ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-[11px] text-subtle",
					children: research.disagreements
				}) : null
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-fg",
				children: [mode === "original" ? guess.name : mode === "distorted" ? "Distorted override" : mode === "clean" ? "Clean override" : "Acoustic override", mode === "original" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-subtle",
					children: [" · ", guess.amp]
				}) : null]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-subtle",
				children: mode === "original" ? "Genre guess. No researched tone for this song yet." : "User override. The song tone is paused."
			})] }),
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-12",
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
