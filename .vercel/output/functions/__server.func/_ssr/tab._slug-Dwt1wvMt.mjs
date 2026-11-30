import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ChevronDown, S as Download, a as Timer, b as Guitar, c as Settings, d as Play, f as PersonStanding, l as Repeat, m as Pause, n as VolumeX, o as StickyNote, p as Pencil, r as Volume2, s as Star, u as Printer, v as Layers, x as Drum, y as Headphones } from "../_libs/lucide-react.mjs";
import { A as withPreviewPrefix, E as toggleFavorite, N as formatTuning, T as saveUserTab, b as findUserSong, c as builtSearchLinks, g as StageSpinner, j as TECH_LEGEND, k as getBySlug, s as Route$1, w as pushRecent, x as loadFavorites, y as findTab } from "./router-CsBZZTl_.mjs";
import { n as AppShell, t as ACCURACY_LABEL } from "./app-shell-68jYmjie.mjs";
import { a as voteVersion, i as versionsFor, t as getVersion } from "./community-Eyz4y1O6.mjs";
import { n as useAccount } from "./need-account-CMzeShgI.mjs";
import { n as trackTone, r as trackTuning, t as trackCapo } from "./tracks-Do3kziB2.mjs";
import { t as TabStaff } from "./tab-staff-DcDivvSl.mjs";
import { t as TabPlayerEngine } from "./audio-DQqcwg_P.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
import { n as toneForSong } from "./tones-CKdf2vDA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-Dwt1wvMt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VIEWS = [
	{
		id: "tab",
		label: "Tab"
	},
	{
		id: "staff",
		label: "Tab + staff"
	},
	{
		id: "chords",
		label: "Chords"
	}
];
var TONES = [
	{
		id: "acoustic",
		label: "Acoustic",
		short: "Acoustic"
	},
	{
		id: "clean",
		label: "Clean",
		short: "Clean"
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
function PlayerRow({ song, trackIndex, view, onView, fav, onFav, onEdit, playing, onPlay, speed, tempo, onSpeed, loop, onLoop, tone, onTone, muted, solo, onMuteTrack, onSoloTrack, onSelectTrack, stackParts, onStackParts, countIn, onCountIn, countBeat, countBeats, metronome, onMetronome, onExport, onPrint, legend, onLegend, sectionIndex, onSection, clicks, onAddNote }) {
	const [drawer, setDrawer] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const track = song.tracks[trackIndex];
	const tuning = track ? formatTuning(trackTuning(song, track)) : formatTuning(song.tuning);
	const capo = track ? trackCapo(song, track) : song.capo;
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
									children: [item.label, track ? ` · ${track.name}` : ""]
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Tuning",
						pressed: drawer === "tuning",
						onClick: () => toggleDrawer("tuning"),
						badge: capo ? String(capo) : void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Guitar, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Speed",
						pressed: drawer === "speed",
						onClick: () => toggleDrawer("speed"),
						badge: `${speed}%`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonStanding, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Loop",
						pressed: loop,
						onClick: () => onLoop(!loop),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "size-5" })
					}),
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
								className: "flex h-16 flex-col overflow-hidden rounded-lg border border-border",
								children: TONES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": item.label,
									"aria-pressed": tone === item.id,
									onClick: () => onTone(item.id),
									className: tone === item.id ? "flex flex-1 items-center px-2 text-xs bg-amber text-bg" : "flex flex-1 items-center px-2 text-xs text-muted",
									children: item.short
								}, item.id))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
						label: "Tracks",
						pressed: drawer === "tracks",
						onClick: () => toggleDrawer("tracks"),
						badge: String(song.tracks.length),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-5" })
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drum, { className: "size-5" })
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
			drawer === "tuning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DrawerBox, {
				title: "Tuning",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm",
						children: tuning
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: ["Capo ", capo ? `fret ${capo}` : "off"]
					}),
					track ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-subtle",
						children: track.name
					}) : null
				]
			}) : null,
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
			drawer === "tracks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawerBox, {
				title: "Tracks",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [song.tracks.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": !stackParts && trackIndex === index,
								onClick: () => onSelectTrack(index),
								className: !stackParts && trackIndex === index ? "h-11 rounded-lg bg-amber px-3 text-sm text-bg" : "h-11 rounded-lg border border-border px-3 text-sm",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `${muted.includes(index) ? "Unmute" : "Mute"} ${item.name}`,
								"aria-pressed": muted.includes(index),
								onClick: () => onMuteTrack(index),
								className: "h-11 rounded-lg border border-border px-3 text-xs text-muted",
								children: muted.includes(index) ? "Muted" : "Mute"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `${solo === index ? "Unsolo" : "Solo"} ${item.name}`,
								"aria-pressed": solo === index,
								onClick: () => onSoloTrack(index),
								className: "h-11 rounded-lg border border-border px-3 text-xs text-muted",
								children: solo === index ? "Clear" : "Solo"
							})
						]
					}, item.id)), song.tracks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": stackParts,
						onClick: () => onStackParts(!stackParts),
						className: "h-11 w-fit rounded-lg border border-border px-3 text-sm",
						children: stackParts ? "Showing all parts" : "Show all parts"
					}) : null]
				})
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
	const [stackParts, setStackParts] = (0, import_react.useState)(false);
	const [fav, setFav] = (0, import_react.useState)(false);
	const [legend, setLegend] = (0, import_react.useState)(false);
	const [wiki, setWiki] = (0, import_react.useState)([]);
	const [drafting, setDrafting] = (0, import_react.useState)(false);
	const [sectionIndex, setSectionIndex] = (0, import_react.useState)(null);
	const [solo, setSolo] = (0, import_react.useState)(null);
	const [muted, setMuted] = (0, import_react.useState)([]);
	const [tones, setTones] = (0, import_react.useState)({});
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
			setSectionIndex(head.sectionIndex);
			if (!e.playing) setPlaying(false);
		};
		if (next) {
			setTab(next);
			setDrafting(false);
			setWiki(versionsFor(next.title, next.artist));
			setSpeed(100);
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
	function performed(toneMap, muteList, soloIndex) {
		return {
			...song,
			tracks: song.tracks.map((track, i) => ({
				...track,
				tone: toneMap[track.id] ?? trackTone(song, track),
				muted: soloIndex !== null ? i !== soloIndex : muteList.includes(i)
			}))
		};
	}
	async function start(next) {
		if (!song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)))) return;
		const tempoPlay = next?.tempo ?? tempoNow;
		const toneMap = next?.tones ?? tones;
		const muteList = next?.muted ?? muted;
		const soloIndex = next?.solo === void 0 ? solo : next.solo;
		const loopNow = next?.loop ?? loop;
		setPlaying(true);
		await engine.current.play(performed(toneMap, muteList, soloIndex), {
			tempo: tempoPlay,
			trackIndex,
			loop: loopNow,
			sectionIndex,
			startCol: col >= 0 ? col : 0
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
	const chordTrack = song.tracks.findIndex((item) => /chord/i.test(item.name));
	const staffTrack = view === "chords" && chordTrack >= 0 ? chordTrack : trackIndex;
	const shown = song.tracks[staffTrack] ?? viewTrack;
	const currentTone = shown ? tones[shown.id] ?? trackTone(song, shown) : "clean";
	function chooseTone(nextTone) {
		const next = Object.fromEntries(song.tracks.map((track) => [track.id, nextTone]));
		setTones(next);
		if (playing) start({ tones: next });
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
		const next = solo === index ? null : index;
		setSolo(next);
		if (playing) start({ solo: next });
	}
	function chooseView(next) {
		setView(next);
		if (next === "chords") {
			const chord = song.tracks.findIndex((track) => /chord/i.test(track.name));
			if (chord >= 0) {
				setTrackIndex(chord);
				setStackParts(false);
			}
		}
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
				genre: tab.genre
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
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerRow, {
						song,
						trackIndex: staffTrack,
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
						tone: currentTone,
						onTone: chooseTone,
						muted,
						solo,
						onMuteTrack: muteTrack,
						onSoloTrack: soloTrack,
						onSelectTrack: (index) => {
							setTrackIndex(index);
							setStackParts(false);
							setSectionIndex(null);
							setCol(0);
							if (view === "chords" && !/chord/i.test(song.tracks[index]?.name ?? "")) setView("tab");
						},
						stackParts,
						onStackParts: setStackParts,
						countIn,
						onCountIn: setCountIn,
						countBeat,
						countBeats,
						metronome,
						onMetronome: setMetronome,
						onExport: () => {
							const text = tabToAscii(song, staffTrack);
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
					}),
					view === "chords" && chordTrack < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-subtle",
						children: "This chart has no chord track. The guitar tab is still below."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						children: stackParts && view !== "chords" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4",
							children: tab.tracks.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs tracking-widest text-amber uppercase",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
								tab: played,
								trackIndex: index,
								sectionIndex,
								activeCol: trackIndex === index ? col : -1,
								onColClick: setCol,
								notation: view === "staff"
							})] }, item.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
							tab: played,
							trackIndex: staffTrack,
							sectionIndex,
							activeCol: col,
							onColClick: setCol,
							notation: view === "staff"
						})
					})
				]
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
function ToneStrip({ title, artist, genre }) {
	const patch = toneForSong(title, artist, genre);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-sm border border-border px-3 py-3",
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-fg",
				children: [patch.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-subtle",
					children: [" · ", patch.amp]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-subtle",
				children: patch.chain.join(" → ")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted",
				children: patch.knobs.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					k.label,
					" ",
					k.value
				] }, k.id))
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
