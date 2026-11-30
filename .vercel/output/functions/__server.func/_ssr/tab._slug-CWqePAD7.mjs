import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, i as Play, r as Star } from "../_libs/lucide-react.mjs";
import { A as withPreviewPrefix, E as toggleFavorite, N as formatTuning, T as saveUserTab, b as findUserSong, c as builtSearchLinks, g as StageSpinner, j as TECH_LEGEND, k as getBySlug, s as Route$1, w as pushRecent, x as loadFavorites, y as findTab } from "./router-BesGOJQr.mjs";
import { n as AppShell, t as ACCURACY_LABEL } from "./app-shell-Ig5hsjxT.mjs";
import { a as voteVersion, i as versionsFor, t as getVersion } from "./community-C9QtkuqX.mjs";
import { n as useAccount } from "./need-account-DumP_jIW.mjs";
import { n as trackTone, r as trackTuning, t as trackCapo } from "./tracks-Do3kziB2.mjs";
import { t as TabStaff } from "./tab-staff-BCrZs6cY.mjs";
import { t as TabPlayerEngine } from "./audio-DQqcwg_P.mjs";
import { t as tabToAscii } from "./ascii-DR1OVx61.mjs";
import { n as toneForSong } from "./tones-CKdf2vDA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-CWqePAD7.js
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
	const [legend, setLegend] = (0, import_react.useState)(false);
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
					tab.attribution ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-subtle",
						children: tab.attribution
					}) : null,
					tab.accuracy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-subtle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-2 rounded-sm border border-border px-1.5 py-0.5 uppercase tracking-wide",
							children: ACCURACY_LABEL[tab.accuracy]
						}), tab.excerpt ? "Checked excerpt. Not a full song." : null]
					}) : tab.excerpt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-subtle",
						children: "Checked excerpt. Not a full song."
					}) : null,
					tab.accuracyNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-xl text-xs text-subtle",
						children: tab.accuracyNote
					}) : null,
					tab.coverage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-xl text-xs text-subtle",
						children: tab.coverage
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/transcribe",
							search: { q: `${tab.title} ${tab.artist}` },
							className: "inline-flex h-11 items-center rounded-md bg-amber px-4 text-sm text-bg no-underline",
							children: "Transcribe full song from your own recording"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm",
							onClick: () => {
								localStorage.setItem("fretforge.pending-tab", JSON.stringify(tab));
								window.location.assign(`/submit?title=${encodeURIComponent(tab.title)}&artist=${encodeURIComponent(tab.artist)}&slug=${encodeURIComponent(tab.slug)}`);
							},
							children: "Submit or correct this tab"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/workshop",
							search: { id: tab.id },
							className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
							children: "Refine"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (!user) {
									window.location.assign("/login");
									return;
								}
								setFav(toggleFavorite(tab.id).includes(tab.id));
							},
							className: "inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								className: "size-4",
								fill: fav ? "var(--ff-amber)" : "none"
							}), fav ? "Saved" : "Save"]
						})
					]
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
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
				}), wiki.length ? wiki.map((ver, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
				}, ver.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-2 text-muted",
					children: "Empty rack for this one."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 rounded-sm border border-border bg-bg px-4 py-3 text-sm text-muted",
				children: tab.excerpt ? "This chart is an excerpt. Transcribe the rest from a recording you own, or submit your own full tab." : "Play it here. Correct it in the workshop if a note is wrong."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 wood-panel rounded-xl p-3 md:p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap gap-2",
						children: [tab.tracks.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setTrackIndex(i);
										setStackParts(false);
										setSectionIndex(null);
									},
									className: !stackParts && trackIndex === i ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
									children: t.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "rounded-sm border border-border px-2 py-2 text-[10px] text-muted",
									onClick: () => setMuted((curr) => curr.includes(i) ? curr.filter((n) => n !== i) : [...curr, i]),
									children: muted.includes(i) ? "Unmute" : "Mute"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "rounded-sm border border-border px-2 py-2 text-[10px] text-muted",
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
									className: "h-8 rounded-sm border border-border bg-bg px-1 text-[10px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "acoustic",
											children: "Acoustic"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "clean",
											children: "Clean electric"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "distorted",
											children: "Distorted"
										})
									]
								})
							]
						}, t.id)), tab.tracks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStackParts(true),
							className: stackParts ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
							children: "All parts"
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap gap-2",
						children: [(viewTrack?.sections ?? []).map((section, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSectionIndex(i);
								setCol(0);
							},
							className: sectionIndex === i ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
							children: [section.name, section.accuracy ? ` · ${ACCURACY_LABEL[section.accuracy]}` : ""]
						}, `${section.name}-${i}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSectionIndex(null),
							className: sectionIndex === null ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
							children: "Whole song"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void togglePlay(),
								className: "inline-flex size-11 items-center justify-center rounded-md bg-amber text-bg",
								"aria-label": playing ? "Pause" : "Play",
								children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-xs text-muted",
								children: [
									"Tempo",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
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
										className: "tabular-nums text-fg",
										children: tempo
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-xs text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: loop,
									onChange: (e) => setLoop(e.target.checked)
								}), "Loop"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAscii((v) => !v),
								className: "rounded-sm border border-border px-3 py-2 text-xs",
								children: ascii ? "Graphical" : "ASCII"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setLegend((v) => !v),
								className: "rounded-sm border border-border px-3 py-2 text-xs",
								children: "Legend"
							})
						]
					}),
					ascii ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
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
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl tracking-[0.06em]",
						children: "Bench notes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3",
						children: [tab.comments.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-subtle",
								children: [
									c.author,
									" · ",
									c.at
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: c.text
							})]
						}, i)), !tab.comments.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "No notes yet."
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 text-sm text-amber",
						onClick: () => {
							const text = window.prompt("Add a bench note");
							if (!text) return;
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
						},
						children: "Add a note"
					})
				]
			})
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
