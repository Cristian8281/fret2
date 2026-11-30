import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, i as Play, r as Star } from "../_libs/lucide-react.mjs";
import { A as withPreviewPrefix, E as toggleFavorite, N as formatTuning, b as findUserSong, c as builtSearchLinks, g as StageSpinner, j as TECH_LEGEND, k as getBySlug, s as Route$1, w as pushRecent, x as loadFavorites, y as findTab } from "./router-tPNi_B6F.mjs";
import { n as AppShell, t as ACCURACY_LABEL } from "./app-shell-O-X_a-Vk.mjs";
import { i as versionsFor, t as getVersion } from "./community-DBrpTJ90.mjs";
import { n as useAccount } from "./need-account-CmzBtBQn.mjs";
import { n as trackTone, r as trackTuning, t as trackCapo } from "./tracks-Do3kziB2.mjs";
import { t as TabStaff } from "./tab-staff-BCrZs6cY.mjs";
import { t as TabPlayerEngine } from "./audio-DQqcwg_P.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
import { n as toneForSong } from "./tones-CKdf2vDA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-DOX2xIFj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	const [tempo, setTempo] = (0, import_react.useState)(tab?.bpm ?? 100);
	const [col, setCol] = (0, import_react.useState)(-1);
	const [ascii, setAscii] = (0, import_react.useState)(false);
	const [loop, setLoop] = (0, import_react.useState)(false);
	const [trackIndex, setTrackIndex] = (0, import_react.useState)(0);
	const [stackParts, setStackParts] = (0, import_react.useState)(false);
	const [fav, setFav] = (0, import_react.useState)(false);
	const [wiki, setWiki] = (0, import_react.useState)([]);
	const [drafting, setDrafting] = (0, import_react.useState)(false);
	const [sectionIndex, setSectionIndex] = (0, import_react.useState)(null);
	const [solo, setSolo] = (0, import_react.useState)(null);
	const [muted, setMuted] = (0, import_react.useState)([]);
	const [tones, setTones] = (0, import_react.useState)({});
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
			setTempo(next.bpm);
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
			setTempo(body.tab.bpm);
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
	const asciiText = (0, import_react.useMemo)(() => tab ? tabToAscii(tab, trackIndex) : "", [tab, trackIndex]);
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
		const tempoNow = next?.tempo ?? tempo;
		setPlaying(true);
		await engine.current.play(performed(next?.tones ?? tones, muted, solo), {
			tempo: tempoNow,
			trackIndex,
			loop,
			sectionIndex,
			startCol: col >= 0 ? col : 0
		});
		if (!engine.current.playing) setPlaying(false);
	}
	async function togglePlay() {
		if (playing) {
			engine.current.stop();
			setPlaying(false);
			return;
		}
		await start();
	}
	const sectionLabel = sectionIndex == null ? "Whole song" : viewTrack?.sections[sectionIndex]?.name ?? "Section";
	const trackLabel = viewTrack?.name ?? "Track";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "truncate font-display text-4xl md:text-5xl",
							children: tab.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-muted",
							children: tab.artist
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-subtle",
							children: [
								tab.key,
								" · ",
								formatTuning(viewTrack ? trackTuning(song, viewTrack) : tab.tuning),
								viewTrack && trackCapo(song, viewTrack) ? ` · capo ${trackCapo(song, viewTrack)}` : "",
								" · ",
								tab.bpm,
								" BPM"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Menu$1, {
					label: "More",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex h-11 w-full items-center gap-2 text-left text-sm",
							onClick: () => {
								if (!user) {
									window.location.assign("/login");
									return;
								}
								setFav(toggleFavorite(tab.id).includes(tab.id));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								className: "size-4",
								fill: fav ? "var(--ff-amber)" : "none"
							}), fav ? "Saved" : "Save"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/workshop",
							search: { id: tab.id },
							className: "flex h-11 items-center text-sm text-fg no-underline",
							children: "Refine"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/transcribe",
							search: { q: `${tab.title} ${tab.artist}` },
							className: "flex h-11 items-center text-sm text-fg no-underline",
							children: "Transcribe from your recording"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "flex h-11 w-full items-center text-left text-sm",
							onClick: () => {
								localStorage.setItem("fretforge.pending-tab", JSON.stringify(tab));
								window.location.assign(`/submit?title=${encodeURIComponent(tab.title)}&artist=${encodeURIComponent(tab.artist)}&slug=${encodeURIComponent(tab.slug)}`);
							},
							children: "Submit or correct"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "flex h-11 w-full items-center text-left text-sm",
							onClick: () => setAscii((v) => !v),
							children: ascii ? "Show tab" : "Show ASCII"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 wood-panel rounded-xl p-3 md:p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void togglePlay(),
							className: "inline-flex size-11 items-center justify-center rounded-md bg-amber text-bg",
							"aria-label": playing ? "Pause" : "Play",
							children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Menu$1, {
							label: sectionLabel,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
									active: sectionIndex === null,
									onClick: () => {
										setSectionIndex(null);
										setCol(0);
									},
									children: "Whole song"
								}),
								(viewTrack?.sections ?? []).map((section, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuButton, {
									active: sectionIndex === i,
									onClick: () => {
										setSectionIndex(i);
										setCol(0);
									},
									children: [section.name, section.accuracy ? ` · ${ACCURACY_LABEL[section.accuracy]}` : ""]
								}, `${section.name}-${i}`)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-2 flex h-11 items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: loop,
										onChange: (e) => setLoop(e.target.checked)
									}), "Loop"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Menu$1, {
							label: trackLabel,
							children: [tab.tracks.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-border py-2 last:border-b-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-sm",
									onClick: () => {
										setTrackIndex(i);
										setStackParts(false);
									},
									children: t.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-xs text-muted",
											onClick: () => setMuted((curr) => curr.includes(i) ? curr.filter((n) => n !== i) : [...curr, i]),
											children: muted.includes(i) ? "Unmute" : "Mute"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-xs text-muted",
											onClick: () => setSolo((curr) => curr === i ? null : i),
											children: solo === i ? "Unsolo" : "Solo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											"aria-label": `${t.name} tone`,
											value: tones[t.id] ?? trackTone(song, t),
											onChange: (e) => {
												const tone = e.target.value;
												const next = {
													...tones,
													[t.id]: tone
												};
												setTones(next);
												if (playing) start({ tones: next });
											},
											className: "h-9 rounded-sm border border-border bg-bg px-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "acoustic",
													children: "Acoustic"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "clean",
													children: "Clean"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "distorted",
													children: "Distorted"
												})
											]
										})
									]
								})]
							}, t.id)), tab.tracks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 h-11 text-sm",
								onClick: () => setStackParts(true),
								children: stackParts ? "Showing all parts" : "Show all parts"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu$1, {
							label: `${tempo}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [
									"Speed",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "Tempo",
										type: "range",
										min: 40,
										max: 220,
										value: tempo,
										onChange: (e) => {
											const next = Number(e.target.value);
											setTempo(next);
											if (playing) start({ tempo: next });
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums",
										children: tempo
									})
								]
							})
						})
					]
				}), ascii ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto rounded-md bg-bg p-4 font-mono text-xs text-fg",
					children: asciiText
				}) : stackParts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4",
					children: tab.tracks.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-xs uppercase tracking-wide text-amber",
						children: t.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
						tab: played,
						trackIndex: i,
						sectionIndex,
						activeCol: trackIndex === i ? col : -1,
						onColClick: setCol
					})] }, t.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
					tab: played,
					trackIndex,
					sectionIndex,
					activeCol: col,
					onColClick: setCol
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer text-sm text-muted",
					children: "Details"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-3 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [ACCURACY_LABEL[tab.accuracy ?? "needs-review"], tab.coverage ? ` · ${tab.coverage}` : ""] }),
						tab.accuracyNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: tab.accuracyNote }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Plucked string. Not the record." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SongExtras, {
							title: tab.title,
							artist: tab.artist
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToneStrip, {
							title: tab.title,
							artist: tab.artist,
							genre: tab.genre
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
							children: TECH_LEGEND.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-amber",
								children: item.mark
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2",
								children: item.label
							})] }, item.id))
						}),
						wiki.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: wiki.map((ver) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/tab/$slug",
							params: { slug },
							search: { v: ver.id },
							className: "mr-3 text-amber no-underline",
							children: ver.author
						}, ver.id)) }) : null
					]
				})]
			})
		]
	}) });
}
function Menu$1({ label, children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-expanded": open,
			className: "flex h-11 items-center rounded-sm border border-border bg-bg px-3 text-sm",
			onClick: () => setOpen((value) => !value),
			children: label
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute left-0 z-30 mt-1 w-64 max-w-[calc(100vw-2rem)] rounded-sm border border-border bg-bg p-3",
			onClick: (event) => {
				const target = event.target;
				if (target.closest("select, input, label")) return;
				if (target.closest("button")) setOpen(false);
			},
			children
		}) : null]
	});
}
function MenuButton({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: active ? "flex h-11 w-full items-center text-left text-sm text-amber" : "flex h-11 w-full items-center text-left text-sm",
		children
	});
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
//#endregion
export { TabPage as component };
