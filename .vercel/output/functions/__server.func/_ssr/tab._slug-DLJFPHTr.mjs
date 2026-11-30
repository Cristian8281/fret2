import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, i as Play, r as Star } from "../_libs/lucide-react.mjs";
import { D as TECH_LEGEND, E as withPreviewPrefix, S as toggleFavorite, T as getBySlug, _ as loadFavorites, b as pushRecent, c as builtSearchLinks, g as findTab, k as formatTuning, s as Route$1, x as saveUserTab } from "./router-BQOlAuXN.mjs";
import { n as AppShell, t as ACCURACY_LABEL } from "./app-shell-DwYMpyP1.mjs";
import { a as voteVersion, i as versionsFor, t as getVersion } from "./community-CSN99P5F.mjs";
import { n as useAccount } from "./need-account-DTecyCLX.mjs";
import { t as TabStaff } from "./tab-staff-DiHt57_O.mjs";
import { t as TabPlayerEngine } from "./audio-CzIqPU3p.mjs";
import { t as tabToAscii } from "./ascii-DqYGvadN.mjs";
import { n as toneForSong } from "./tones-CKdf2vDA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tab._slug-DLJFPHTr.js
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
function TabLinkList({ links }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-2 space-y-2",
		children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: link.url,
				target: "_blank",
				rel: "noreferrer",
				className: "text-sm text-fg",
				children: [link.source, link.listingTitle ? ` · ${link.listingTitle}` : ""]
			}),
			link.difficulty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 text-xs text-subtle",
				children: link.difficulty
			}) : null,
			link.rating !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 text-xs text-subtle",
				children: link.rating
			}) : null,
			link.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-subtle",
				children: link.note
			}) : null
		] }, `${link.source}-${link.url}`))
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
function sourceLinks(title, artist) {
	const q = encodeURIComponent(`${title} ${artist}`);
	const raw = `${title} ${artist}`;
	return {
		youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${raw} official`)}`,
		spotify: `https://open.spotify.com/search/${q}`,
		apple: `https://music.apple.com/us/search?term=${q}`,
		bandcamp: `https://bandcamp.com/search?q=${q}`,
		soundcloud: `https://soundcloud.com/search?q=${q}`,
		ultimateGuitar: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${q}`,
		songsterr: `https://www.songsterr.com/?pattern=${q}`
	};
}
var LISTEN_PLACES = [
	{
		id: "youtube",
		label: "YouTube"
	},
	{
		id: "spotify",
		label: "Spotify"
	},
	{
		id: "apple",
		label: "Apple Music"
	},
	{
		id: "bandcamp",
		label: "Bandcamp"
	},
	{
		id: "soundcloud",
		label: "SoundCloud"
	}
];
function MissingChart({ query, title, artist = "", mbid }) {
	const songTitle = title?.trim() || query.trim() || "Untitled";
	const songArtist = artist.trim();
	const links = sourceLinks(songTitle, songArtist);
	const directory = useSongDirectory(songTitle, songArtist, mbid);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: songTitle
			}),
			songArtist ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted",
				children: songArtist
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-subtle",
				children: "No checked chart in fret² for this title."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/transcribe",
					search: { q: query },
					className: "inline-flex h-11 items-center rounded-md bg-amber px-4 text-sm text-bg no-underline",
					children: "Transcribe a recording"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/workshop",
					className: "inline-flex h-11 items-center rounded-md border border-border px-4 text-sm text-fg no-underline",
					children: "Write it in the workshop"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wide text-subtle",
					children: "Listen"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: LISTEN_PLACES.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: links[place.id],
						target: "_blank",
						rel: "noreferrer",
						className: "rounded-sm border border-border px-3 py-2 text-sm text-fg no-underline",
						children: place.label
					}, place.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Best tabs elsewhere"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-subtle",
						children: "Links only. No tab body is stored."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLinkList, { links: directory.links })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoutFlags, { findings: directory.findings })
		]
	});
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
	const [listenOpen, setListenOpen] = (0, import_react.useState)(false);
	const [wiki, setWiki] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const checked = catalogHit ?? getBySlug(slug);
		const stored = findTab(slug);
		const next = (v ? getVersion(v)?.tab : void 0) ?? checked ?? (stored?.source === "user" ? stored : void 0) ?? stored;
		setTab(next);
		if (next) {
			setWiki(versionsFor(next.title, next.artist));
			setTempo(next.bpm);
			setFav(loadFavorites().includes(next.id));
			if (next.source !== "generated") pushRecent(next.id);
		}
		const e = engine.current;
		e.onTick = (head) => {
			setCol(head.colIndex);
			if (!e.playing) setPlaying(false);
		};
		return () => e.stop();
	}, [
		slug,
		catalogHit?.id,
		v
	]);
	const asciiText = (0, import_react.useMemo)(() => tab ? tabToAscii(tab, trackIndex) : "", [tab, trackIndex]);
	if (!tab) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissingChart, {
		query: searchTitle || slug.replace(/-/g, " "),
		title: searchTitle,
		artist: searchArtist,
		mbid
	}) });
	const song = tab;
	const links = sourceLinks(tab.title, tab.artist);
	async function togglePlay() {
		const e = engine.current;
		if (playing) {
			e.stop();
			setPlaying(false);
			return;
		}
		if (!song.tracks.some((track) => track.sections.some((section) => section.cols.some((column) => column.n.length)))) return;
		setPlaying(true);
		await e.play(song, {
			tempo,
			trackIndex,
			loop,
			startCol: col >= 0 ? col : 0
		});
		if (!e.playing) setPlaying(false);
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: links.ultimateGuitar,
								target: "_blank",
								rel: "noreferrer",
								className: "text-fg",
								children: "Ultimate Guitar"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: links.songsterr,
								target: "_blank",
								rel: "noreferrer",
								className: "text-fg",
								children: "Songsterr"
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setListenOpen((v) => !v),
								className: "ff-btn inline-flex h-11 items-center rounded-md bg-amber px-4 font-display text-bg",
								children: "Listen"
							}), listenOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-0 z-20 mt-1 min-w-44 overflow-hidden rounded-sm border border-border bg-bg",
								children: LISTEN_PLACES.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: links[place.id],
									target: "_blank",
									rel: "noreferrer",
									className: "block px-3 py-2 text-sm text-fg no-underline hover:bg-surface",
									onClick: () => setListenOpen(false),
									children: place.label
								}, place.id))
							}) : null]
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
						value: formatTuning(tab.tuning)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "Capo",
						value: tab.capo ? `Fret ${tab.capo}` : "None"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-sm border border-border bg-bg px-4 py-3 text-sm text-muted",
				children: [
					"Licensed charts stay on",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: links.ultimateGuitar,
						target: "_blank",
						rel: "noreferrer",
						className: "text-amber",
						children: "Ultimate Guitar"
					}),
					" ",
					"and",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: links.songsterr,
						target: "_blank",
						rel: "noreferrer",
						className: "text-amber",
						children: "Songsterr"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 wood-panel rounded-xl p-3 md:p-4",
				children: [
					tab.tracks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap gap-2",
						children: [tab.tracks.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setTrackIndex(i);
								setStackParts(false);
							},
							className: !stackParts && trackIndex === i ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
							children: t.name
						}, t.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStackParts(true),
							className: stackParts ? "rounded-sm bg-amber px-3 py-2 text-xs text-bg" : "rounded-sm border border-border px-3 py-2 text-xs text-muted",
							children: "All parts"
						})]
					}) : null,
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
										max: 180,
										value: tempo,
										onChange: (e) => setTempo(Number(e.target.value))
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
							tab,
							trackIndex: i,
							activeCol: trackIndex === i ? col : -1,
							onColClick: setCol
						})] }, t.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
						tab,
						trackIndex,
						activeCol: col,
						onColClick: setCol
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-subtle",
				children: "Synth through the staff. Not the record."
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
	const { links, findings } = useSongDirectory(title, artist);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-sm border border-border px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm uppercase",
				children: "Best tabs elsewhere"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-subtle",
				children: "Links only. No tab body is stored."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLinkList, { links })
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoutFlags, { findings })] });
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
