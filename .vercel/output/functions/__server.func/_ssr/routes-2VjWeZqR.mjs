import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as GENRES, E as CATALOG, M as formatTuning, R as slugify, c as openFromQuery, h as StageSpinner, k as withPreviewPrefix, v as findTab, x as loadRecent } from "./router-D0tNmTpm.mjs";
import { n as FretMark, t as AppShell } from "./app-shell-CN0B_my5.mjs";
import { n as useAccount, t as NeedAccount } from "./need-account-BjN8FyTc.mjs";
import { t as TabStaff } from "./tab-staff-BeBUO_Tl.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-2VjWeZqR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EXTRA = [
	{
		title: "Smells Like Teen Spirit",
		artist: "Nirvana",
		genre: "Grunge"
	},
	{
		title: "Heart-Shaped Box",
		artist: "Nirvana",
		genre: "Grunge"
	},
	{
		title: "Master of Puppets",
		artist: "Metallica",
		genre: "Metal"
	},
	{
		title: "Fade to Black",
		artist: "Metallica",
		genre: "Metal"
	},
	{
		title: "Blue Dream",
		artist: "Dance Gavin Dance",
		genre: "Post-Hardcore"
	},
	{
		title: "Death of a Strawberry",
		artist: "Dance Gavin Dance",
		genre: "Post-Hardcore"
	}
];
var ALL = [...CATALOG.map((s) => ({
	title: s.title,
	artist: s.artist,
	genre: s.genre,
	slug: s.slug
}))];
for (const song of EXTRA) {
	const key = `${song.title.toLowerCase()}|${song.artist.toLowerCase()}`;
	if (!ALL.some((s) => `${s.title.toLowerCase()}|${s.artist.toLowerCase()}` === key)) ALL.push(song);
}
function score(hit, q) {
	const title = hit.title.toLowerCase();
	const artist = hit.artist.toLowerCase();
	const hay = `${title} ${artist}`;
	if (title === q || hay === q || `${title} by ${artist}` === q) return 100;
	if (title.startsWith(q)) return 90;
	if (hay.startsWith(q)) return 85;
	if (title.includes(q)) return 70;
	const words = q.split(/\s+/).filter((w) => w.length > 2);
	if (!words.length) return 0;
	const titleHits = words.filter((w) => title.includes(w)).length;
	const artistHits = words.filter((w) => artist.includes(w)).length;
	if (titleHits === 0) return 0;
	return 40 + titleHits * 10 + artistHits * 2;
}
function searchSongs(query, limit = 8) {
	const q = query.trim().toLowerCase();
	if (q.length < 1) return [];
	return ALL.map((hit) => ({
		hit,
		n: score(hit, q)
	})).filter((x) => x.n > 0).sort((a, b) => b.n - a.n || a.hit.title.localeCompare(b.hit.title)).slice(0, limit).map((x) => x.hit);
}
function queryForHit(hit) {
	return `${hit.title} by ${hit.artist}`;
}
function mergeSongHits(local, remote) {
	const out = [];
	const index = /* @__PURE__ */ new Map();
	for (const hit of [...local, ...remote]) {
		const key = `${hit.title.toLowerCase()}|${hit.artist.toLowerCase()}`;
		const at = index.get(key);
		if (at === void 0) {
			index.set(key, out.length);
			out.push(hit);
			continue;
		}
		const prev = out[at];
		out[at] = {
			...hit,
			...prev,
			slug: prev.slug ?? hit.slug,
			mbid: prev.mbid ?? hit.mbid,
			genre: prev.genre || hit.genre
		};
	}
	return out;
}
function cn(...parts) {
	return twMerge(parts.filter(Boolean).join(" "));
}
function SongSearch({ value, onChange, onSubmitQuery, onPick, placeholder = "Song + artist", inputClassName, dark = false }) {
	const navigate = useNavigate();
	const box = (0, import_react.useRef)(null);
	const listId = (0, import_react.useId)();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)(0);
	const [remote, setRemote] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const localHits = (0, import_react.useMemo)(() => searchSongs(value, 12), [value]);
	const hits = (0, import_react.useMemo)(() => mergeSongHits(localHits, remote).slice(0, 12), [localHits, remote]);
	(0, import_react.useEffect)(() => {
		const q = value.trim();
		if (q.length < 2) {
			setRemote([]);
			setSearching(false);
			return;
		}
		const ctrl = new AbortController();
		setSearching(true);
		const timer = window.setTimeout(() => {
			fetch(withPreviewPrefix(`/api/search?q=${encodeURIComponent(q)}`), { signal: ctrl.signal }).then((res) => res.ok ? res.json() : { results: [] }).then((body) => {
				setRemote(body.results ?? []);
				setSearching(false);
			}).catch((err) => {
				if (err instanceof DOMException && err.name === "AbortError") return;
				setSearching(false);
			});
		}, 300);
		return () => {
			ctrl.abort();
			window.clearTimeout(timer);
		};
	}, [value]);
	(0, import_react.useEffect)(() => {
		setActive(0);
	}, [value]);
	(0, import_react.useEffect)(() => {
		function hide(e) {
			if (box.current?.contains(e.target)) return;
			setOpen(false);
		}
		document.addEventListener("mousedown", hide);
		return () => document.removeEventListener("mousedown", hide);
	}, []);
	function pick(hit) {
		const label = queryForHit(hit);
		onChange(label);
		setOpen(false);
		if (onPick) {
			onPick(hit);
			return;
		}
		if (hit.slug) {
			navigate({
				to: "/tab/$slug",
				params: { slug: hit.slug }
			});
			return;
		}
		onSubmitQuery(label);
	}
	function submit() {
		const hit = hits[active];
		if (open && hit) {
			pick(hit);
			return;
		}
		onSubmitQuery(value);
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: box,
		className: "relative min-w-0 flex-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			onChange: (e) => {
				onChange(e.target.value);
				setOpen(true);
			},
			onFocus: () => value.trim() && setOpen(true),
			onKeyDown: (e) => {
				if (e.key === "ArrowDown") {
					e.preventDefault();
					setOpen(true);
					setActive((i) => Math.min(i + 1, Math.max(hits.length - 1, 0)));
				} else if (e.key === "ArrowUp") {
					e.preventDefault();
					setActive((i) => Math.max(i - 1, 0));
				} else if (e.key === "Escape") setOpen(false);
				else if (e.key === "Enter") {
					e.preventDefault();
					submit();
				}
			},
			placeholder,
			role: "combobox",
			"aria-expanded": open && hits.length > 0,
			"aria-controls": listId,
			autoComplete: "off",
			className: inputClassName
		}), open && hits.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			id: listId,
			role: "listbox",
			className: cn("absolute top-full left-0 z-[80] mt-0 max-h-80 w-full overflow-auto rounded-sm border border-border shadow-panel", dark ? "bg-black text-white" : "bg-surface text-fg"),
			children: hits.map((hit, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "option",
				"aria-selected": i === active,
				className: cn("flex w-full flex-col items-start px-3 py-2.5 text-left", i === active ? dark ? "bg-white/10" : "bg-panel" : ""),
				onMouseEnter: () => setActive(i),
				onClick: () => pick(hit),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-base font-bold uppercase leading-tight",
					children: hit.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("text-xs", dark ? "text-white/70" : "text-muted"),
					children: [hit.artist, hit.slug ? " · catalog" : ""]
				})]
			}) }, `${hit.title}-${hit.artist}`))
		}) : open && searching && value.trim().length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: cn("absolute top-full left-0 z-[80] mt-0 max-h-80 w-full overflow-auto rounded-sm border border-border shadow-panel", dark ? "bg-black text-white" : "bg-surface text-fg"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: cn("px-3 py-2.5 text-xs", dark ? "text-white/70" : "text-muted"),
				children: "Searching…"
			})
		}) : null]
	});
}
function Home() {
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)("");
	const [genre, setGenre] = (0, import_react.useState)("All");
	const { user, isPending } = useAccount();
	const featured = CATALOG.filter((s) => s.featured);
	const [recentTab, setRecentTab] = (0, import_react.useState)(CATALOG[0]);
	(0, import_react.useEffect)(() => {
		const id = loadRecent()[0];
		const found = id ? findTab(id) : void 0;
		setRecentTab(found ?? CATALOG[0]);
	}, []);
	const list = (0, import_react.useMemo)(() => {
		return CATALOG.filter((s) => genre === "All" || s.genre === genre);
	}, [genre]);
	const [link, setLink] = (0, import_react.useState)("");
	const [linkStatus, setLinkStatus] = (0, import_react.useState)("");
	function openHit(hit) {
		if (hit.slug) {
			navigate({
				to: "/tab/$slug",
				params: { slug: hit.slug }
			});
			return;
		}
		const slug = slugify(`${hit.title} ${hit.artist}`) || "song";
		navigate({
			to: "/tab/$slug",
			params: { slug },
			search: {
				title: hit.title,
				artist: hit.artist,
				...hit.mbid ? { mbid: hit.mbid } : {}
			}
		});
	}
	async function openQuery(query) {
		const text = query.trim();
		if (!text) return;
		const opened = openFromQuery(text);
		if (opened.tab) {
			navigate({
				to: "/tab/$slug",
				params: { slug: opened.tab.slug }
			});
			return;
		}
		try {
			const res = await fetch(withPreviewPrefix(`/api/search?q=${encodeURIComponent(text)}`));
			if (res.ok) {
				const top = (await res.json()).results?.[0];
				if (top) {
					openHit(top);
					return;
				}
			}
		} catch {}
		navigate({
			to: "/tab/$slug",
			params: { slug: opened.slug },
			search: { title: text }
		});
	}
	function go(e) {
		e.preventDefault();
		openQuery(q);
	}
	async function fromLink(e) {
		e.preventDefault();
		const raw = link.trim();
		if (!raw) return;
		setLinkStatus("Reading the title…");
		let title = raw;
		try {
			const res = await fetch(withPreviewPrefix(`/api/media-title?url=${encodeURIComponent(raw)}`));
			if (res.ok) {
				const body = await res.json();
				if (body.title) title = body.title;
			}
		} catch {
			title = raw;
		}
		setLinkStatus("");
		setQ(title);
		openQuery(title);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-border bg-black",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl px-4 py-10 sm:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FretMark, { className: "mx-auto h-auto w-full max-w-2xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: go,
						className: "mt-8 flex w-full gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SongSearch, {
							value: q,
							onChange: setQ,
							onSubmitQuery: (query) => void openQuery(query),
							onPick: openHit,
							dark: true,
							inputClassName: "h-11 w-full rounded-sm border border-white/25 bg-black px-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-11 shrink-0 rounded-sm border border-white bg-white px-4 text-sm text-black",
							children: "Search"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void fromLink(e),
						className: "mt-8 border-t border-white/15 pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm text-white/70",
								children: "Paste a YouTube or Spotify link"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: link,
									onChange: (e) => setLink(e.target.value),
									placeholder: "https://",
									className: "h-11 w-full rounded-sm border border-white/25 bg-black px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "h-11 shrink-0 rounded-sm border border-white/40 px-4 text-sm text-white",
									children: "Read title"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/transcribe",
								className: "mt-3 inline-block text-sm text-white/70",
								children: "Transcribe"
							}),
							linkStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-white/50",
								children: linkStatus
							}) : null
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative mx-auto max-w-6xl px-4 py-8 sm:py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-extrabold uppercase sm:text-4xl",
					children: "Recently opened"
				}), user && recentTab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [recentTab.title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-subtle",
						children: [" · ", recentTab.artist]
					})]
				}) : null] }), user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/tab/$slug",
					params: { slug: recentTab?.slug ?? CATALOG[0].slug },
					className: "text-sm text-amber no-underline hover:underline",
					children: "Open"
				}) : null]
			}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageSpinner, { className: "h-24 rounded-sm border border-border" }) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-sm border border-border bg-bg p-2 sm:p-3",
				children: recentTab ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, {
					tab: recentTab,
					compact: true
				}) : null
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeedAccount, { line: "Sign in to keep a last-opened chart." })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative mx-auto max-w-6xl px-4 pb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 font-display text-3xl font-extrabold uppercase sm:text-4xl",
				children: "Featured"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2 lg:grid-cols-3",
				children: featured.map((song) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SongCard, { song }, song.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative mx-auto max-w-6xl px-4 pb-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-1.5",
				children: ["All", ...GENRES].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setGenre(g),
					className: genre === g ? "rounded-sm bg-amber px-2.5 py-1.5 text-xs text-bg sm:text-sm" : "rounded-sm border border-border bg-bg px-2.5 py-1.5 text-xs text-muted sm:text-sm",
					children: g
				}, g))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-sm border border-border bg-bg",
				children: list.map((song) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/tab/$slug",
					params: { slug: song.slug },
					className: "grid grid-cols-[1fr_auto] items-center gap-2 border-b border-border px-3 py-2.5 no-underline last:border-b-0 hover:-translate-y-px hover:bg-surface sm:grid-cols-[1fr_auto_auto] sm:px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-display text-lg font-bold uppercase leading-tight text-fg sm:text-xl",
								children: song.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate text-xs text-muted sm:text-sm",
								children: song.artist
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden font-mono text-xs text-subtle sm:block",
							children: formatTuning(song.tuning)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right font-mono text-[11px] text-subtle",
							children: [song.genre, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 block",
								children: [song.difficulty, "/5"]
							})]
						})
					]
				}, song.id))
			})]
		})
	] });
}
function SongCard({ song }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/tab/$slug",
		params: { slug: song.slug },
		className: "ff-card block rounded-sm border border-border bg-bg px-3 py-3 no-underline sm:px-4 sm:py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-wide text-subtle",
				children: song.genre
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-1 font-display text-lg font-extrabold uppercase leading-tight text-fg sm:text-2xl",
				children: song.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 truncate text-xs text-muted sm:text-sm",
				children: song.artist
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-mono text-[11px] text-subtle",
				children: formatTuning(song.tuning)
			})
		]
	});
}
//#endregion
export { Home as component };
