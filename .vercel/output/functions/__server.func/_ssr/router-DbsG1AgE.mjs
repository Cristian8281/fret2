import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, X as require_react, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DbsG1AgE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function N(s, f, t, bTo) {
	return {
		s,
		f,
		...t ? { t } : {},
		...bTo !== void 0 ? { bTo } : {}
	};
}
function C(d, ...n) {
	return {
		d,
		n
	};
}
function rest(d) {
	return {
		d,
		n: []
	};
}
var CATALOG = [
	{
		id: "smoke-on-the-water",
		slug: "smoke-on-the-water",
		title: "Smoke on the Water",
		artist: "Deep Purple",
		genre: "Classic Rock",
		difficulty: 1,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "G",
		bpm: 112,
		timeSig: [4, 4],
		techniques: ["su"],
		rating: 4.8,
		votes: 12840,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "RiffRat",
			text: "Play it as stacked 4ths — that growl is the whole song.",
			at: "2025-11-02"
		}],
		tracks: [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Main riff",
				cols: [
					C(2, N(1, 5), N(2, 5)),
					C(2, N(1, 8), N(2, 8)),
					C(4, N(1, 5), N(2, 10)),
					rest(2),
					C(2, N(1, 5), N(2, 5)),
					C(2, N(1, 8), N(2, 8)),
					C(2, N(1, 5), N(2, 11)),
					C(4, N(1, 5), N(2, 10)),
					rest(2),
					C(2, N(1, 5), N(2, 5)),
					C(2, N(1, 8), N(2, 8)),
					C(4, N(1, 5), N(2, 10)),
					C(2, N(1, 8), N(2, 8)),
					C(6, N(1, 5), N(2, 5)),
					rest(4)
				]
			}]
		}]
	},
	{
		id: "seven-nation-army",
		slug: "seven-nation-army",
		title: "Seven Nation Army",
		artist: "The White Stripes",
		genre: "Rock",
		difficulty: 1,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "E",
		bpm: 124,
		timeSig: [4, 4],
		techniques: [],
		rating: 4.7,
		votes: 9802,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "OctaveJack",
			text: "Sounds huge if you play it an octave up on the D string.",
			at: "2026-01-14"
		}],
		tracks: [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Intro riff",
				cols: [
					C(6, N(1, 7)),
					C(2, N(1, 7)),
					C(4, N(1, 10)),
					C(4, N(1, 7)),
					C(4, N(1, 5)),
					C(4, N(1, 3)),
					C(8, N(1, 2)),
					rest(4)
				]
			}]
		}]
	},
	{
		id: "come-as-you-are",
		slug: "come-as-you-are",
		title: "Come As You Are",
		artist: "Nirvana",
		genre: "Grunge",
		difficulty: 2,
		tuning: [
			"D#2",
			"G#2",
			"C#3",
			"F#3",
			"A#3",
			"D#4"
		],
		capo: 0,
		key: "E minor",
		bpm: 120,
		timeSig: [4, 4],
		techniques: ["su", "sd"],
		rating: 4.6,
		votes: 7421,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "MudhoneyKid",
			text: "Half-step down. The slides make the riff.",
			at: "2025-08-19"
		}],
		tracks: [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Intro",
				cols: [
					C(2, N(1, 0)),
					C(2, N(1, 0)),
					C(2, N(1, 1)),
					C(2, N(1, 2)),
					rest(2),
					C(2, N(1, 2)),
					C(2, N(1, 1)),
					C(2, N(1, 0)),
					C(2, N(1, 0)),
					C(2, N(1, 1)),
					C(2, N(1, 2)),
					C(2, N(1, 1)),
					C(2, N(1, 0)),
					C(4, N(0, 2)),
					C(4, N(0, 2, ["su"]))
				]
			}]
		}]
	},
	{
		id: "wonderwall",
		slug: "wonderwall",
		title: "Wonderwall",
		artist: "Oasis",
		genre: "Britpop",
		difficulty: 2,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 2,
		key: "F# minor",
		bpm: 87,
		timeSig: [4, 4],
		techniques: ["down", "up"],
		rating: 4.5,
		votes: 15602,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "CapoTwo",
			text: "Capo 2. Em7 – G – Dsus4 – A7sus4. Don’t skip the high G string.",
			at: "2026-03-01"
		}],
		tracks: [{
			id: "gtr",
			name: "Acoustic",
			instrument: "guitar6",
			sections: [{
				name: "Verse pattern",
				cols: [
					C(4, N(0, 0), N(1, 2), N(2, 2), N(3, 0), N(4, 3), N(5, 0, ["down"])),
					C(4, N(0, 0), N(1, 2), N(2, 2), N(3, 0), N(4, 3), N(5, 0, ["up"])),
					C(4, N(0, 3), N(1, 2), N(2, 0), N(3, 0), N(4, 0), N(5, 3, ["down"])),
					C(4, N(0, 3), N(1, 2), N(2, 0), N(3, 0), N(4, 0), N(5, 3, ["up"])),
					C(4, N(1, 0), N(2, 0), N(3, 2), N(4, 3), N(5, 2, ["down"])),
					C(4, N(1, 0), N(2, 0), N(3, 2), N(4, 3), N(5, 2, ["up"])),
					C(4, N(1, 0), N(2, 2), N(3, 0), N(4, 3), N(5, 0, ["down"])),
					C(4, N(1, 0), N(2, 2), N(3, 0), N(4, 3), N(5, 0, ["up"]))
				]
			}]
		}]
	},
	{
		id: "stairway-to-heaven",
		slug: "stairway-to-heaven",
		title: "Stairway to Heaven",
		artist: "Led Zeppelin",
		genre: "Classic Rock",
		difficulty: 3,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "A minor",
		bpm: 72,
		timeSig: [4, 4],
		techniques: [],
		rating: 4.9,
		votes: 20113,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "FingerstyleAnn",
			text: "Let every note ring. The beauty is in the overlap.",
			at: "2024-12-11"
		}],
		tracks: [{
			id: "gtr",
			name: "Acoustic",
			instrument: "guitar6",
			sections: [{
				name: "Intro",
				cols: [
					C(2, N(2, 7)),
					C(2, N(3, 5)),
					C(2, N(4, 5)),
					C(2, N(5, 5)),
					C(2, N(5, 7)),
					C(2, N(4, 5)),
					C(2, N(3, 5)),
					C(2, N(5, 7)),
					C(2, N(5, 8)),
					C(2, N(4, 5)),
					C(2, N(3, 5)),
					C(2, N(5, 8)),
					C(2, N(5, 2)),
					C(2, N(4, 3)),
					C(2, N(3, 2)),
					C(2, N(5, 2)),
					C(2, N(5, 0)),
					C(2, N(4, 1)),
					rest(4)
				]
			}]
		}]
	},
	{
		id: "hotel-california",
		slug: "hotel-california",
		title: "Hotel California",
		artist: "Eagles",
		genre: "Classic Rock",
		difficulty: 3,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "B minor",
		bpm: 75,
		timeSig: [4, 4],
		techniques: ["down"],
		rating: 4.8,
		votes: 11290,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "Twelves",
			text: "Bm – F# – A – E – G – D – Em – F#. Arpeggiate, don’t strum through.",
			at: "2025-06-22"
		}],
		tracks: [{
			id: "gtr",
			name: "Guitar 1",
			instrument: "guitar6",
			sections: [{
				name: "Intro progression",
				cols: [
					C(8, N(0, 2), N(1, 2), N(2, 4), N(3, 4), N(4, 3), N(5, 2)),
					C(8, N(0, 2), N(1, 4), N(2, 4), N(3, 3), N(4, 2), N(5, 2)),
					C(8, N(1, 0), N(2, 2), N(3, 2), N(4, 2), N(5, 0)),
					C(8, N(0, 0), N(1, 2), N(2, 2), N(3, 1), N(4, 0), N(5, 0)),
					C(8, N(0, 3), N(1, 2), N(2, 0), N(3, 0), N(4, 0), N(5, 3)),
					C(8, N(1, 0), N(2, 0), N(3, 2), N(4, 3), N(5, 2)),
					C(8, N(0, 0), N(1, 2), N(2, 2), N(3, 0), N(4, 0), N(5, 0)),
					C(8, N(0, 2), N(1, 4), N(2, 4), N(3, 3), N(4, 2), N(5, 2))
				]
			}]
		}]
	},
	{
		id: "enter-sandman",
		slug: "enter-sandman",
		title: "Enter Sandman",
		artist: "Metallica",
		genre: "Metal",
		difficulty: 3,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "E minor",
		bpm: 123,
		timeSig: [4, 4],
		techniques: ["pm", "x"],
		rating: 4.7,
		votes: 13440,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "DownPickDan",
			text: "Palm mute the low E until the open hits bloom.",
			at: "2026-02-08"
		}],
		tracks: [{
			id: "gtr",
			name: "Rhythm",
			instrument: "guitar6",
			sections: [{
				name: "Main riff",
				cols: [
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 2, ["pm"])),
					C(2, N(1, 2)),
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 3, ["pm"])),
					C(2, N(1, 2)),
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 0, ["pm"])),
					C(2, N(0, 2, ["pm"])),
					C(2, N(1, 2)),
					C(2, N(0, 3)),
					C(2, N(0, 2)),
					C(4, N(0, 0))
				]
			}]
		}]
	},
	{
		id: "nothing-else-matters",
		slug: "nothing-else-matters",
		title: "Nothing Else Matters",
		artist: "Metallica",
		genre: "Metal",
		difficulty: 3,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "E minor",
		bpm: 71,
		timeSig: [6, 8],
		techniques: [
			"h",
			"p",
			"vib"
		],
		rating: 4.9,
		votes: 16780,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "CleanTone",
			text: "Open B and high E ring under the hammer-ons.",
			at: "2025-09-30"
		}],
		tracks: [{
			id: "gtr",
			name: "Clean",
			instrument: "guitar6",
			sections: [{
				name: "Intro",
				cols: [
					C(2, N(4, 0), N(5, 0)),
					C(2, N(3, 0)),
					C(2, N(2, 0)),
					C(2, N(3, 0)),
					C(2, N(4, 0)),
					C(2, N(2, 2, ["h"])),
					C(2, N(4, 0), N(5, 0)),
					C(2, N(3, 0)),
					C(2, N(2, 0)),
					C(2, N(3, 0)),
					C(2, N(4, 0)),
					C(2, N(2, 3, ["h"])),
					C(2, N(4, 0), N(5, 0)),
					C(2, N(3, 0)),
					C(2, N(2, 0)),
					C(2, N(3, 0)),
					C(4, N(4, 0, ["vib"]), N(5, 0))
				]
			}]
		}]
	},
	{
		id: "sweet-child-o-mine",
		slug: "sweet-child-o-mine",
		title: "Sweet Child O' Mine",
		artist: "Guns N' Roses",
		genre: "Hard Rock",
		difficulty: 4,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "D",
		bpm: 125,
		timeSig: [4, 4],
		techniques: [],
		rating: 4.8,
		votes: 18990,
		featured: true,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "SlashFan",
			text: "Keep the right hand even. It’s all about the interval jump.",
			at: "2026-04-12"
		}],
		tracks: [{
			id: "gtr",
			name: "Lead",
			instrument: "guitar6",
			sections: [{
				name: "Intro",
				cols: [
					C(2, N(5, 15)),
					C(2, N(4, 15)),
					C(2, N(3, 14)),
					C(2, N(5, 15)),
					C(2, N(4, 14)),
					C(2, N(3, 12)),
					C(2, N(5, 15)),
					C(2, N(4, 12)),
					C(2, N(5, 15)),
					C(2, N(4, 15)),
					C(2, N(3, 14)),
					C(2, N(5, 15)),
					C(2, N(4, 14)),
					C(2, N(3, 12)),
					C(2, N(5, 15)),
					C(2, N(4, 12))
				]
			}]
		}]
	},
	{
		id: "wish-you-were-here",
		slug: "wish-you-were-here",
		title: "Wish You Were Here",
		artist: "Pink Floyd",
		genre: "Classic Rock",
		difficulty: 3,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "G",
		bpm: 60,
		timeSig: [4, 4],
		techniques: ["su"],
		rating: 4.8,
		votes: 9090,
		featured: false,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "GilmourTone",
			text: "12-string vibe, but a good dreadnought is plenty.",
			at: "2025-05-04"
		}],
		tracks: [{
			id: "gtr",
			name: "Acoustic",
			instrument: "guitar6",
			sections: [{
				name: "Intro",
				cols: [
					C(2, N(3, 2)),
					C(2, N(4, 3)),
					C(2, N(5, 3)),
					C(2, N(5, 0)),
					C(2, N(4, 3)),
					C(2, N(3, 2)),
					C(2, N(4, 0)),
					C(2, N(3, 0)),
					C(2, N(2, 0)),
					C(2, N(3, 2)),
					C(2, N(4, 3)),
					C(4, N(5, 3)),
					rest(2)
				]
			}]
		}]
	},
	{
		id: "blackbird",
		slug: "blackbird",
		title: "Blackbird",
		artist: "The Beatles",
		genre: "Folk",
		difficulty: 4,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "G",
		bpm: 94,
		timeSig: [4, 4],
		techniques: [],
		rating: 4.6,
		votes: 6110,
		featured: false,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "ThumbWalker",
			text: "Thumb owns the bass notes. Fingers own the treble.",
			at: "2026-07-18"
		}],
		tracks: [{
			id: "gtr",
			name: "Acoustic",
			instrument: "guitar6",
			sections: [{
				name: "Opening",
				cols: [
					C(2, N(3, 0), N(5, 0)),
					C(2, N(2, 4), N(4, 1)),
					C(2, N(3, 0), N(5, 0)),
					C(2, N(2, 5), N(4, 3)),
					C(2, N(3, 0), N(5, 0)),
					C(2, N(2, 7), N(4, 5)),
					C(2, N(3, 0), N(5, 0)),
					C(4, N(2, 4), N(4, 1)),
					rest(2)
				]
			}]
		}]
	},
	{
		id: "iron-man",
		slug: "iron-man",
		title: "Iron Man",
		artist: "Black Sabbath",
		genre: "Metal",
		difficulty: 2,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "B",
		bpm: 68,
		timeSig: [4, 4],
		techniques: ["b"],
		rating: 4.7,
		votes: 8704,
		featured: false,
		source: "catalog",
		excerpt: true,
		comments: [{
			author: "TonyTone",
			text: "Slow, heavy, and a little behind the beat.",
			at: "2024-10-03"
		}],
		tracks: [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Main riff",
				cols: [
					C(4, N(1, 7), N(2, 9)),
					C(4, N(1, 10), N(2, 12)),
					C(4, N(1, 7), N(2, 9)),
					C(2, N(1, 6), N(2, 8)),
					C(6, N(1, 5), N(2, 7)),
					C(4, N(1, 3), N(2, 5)),
					C(4, N(1, 2), N(2, 4)),
					rest(4)
				]
			}]
		}]
	}
];
var GENRES = [...new Set(CATALOG.map((s) => s.genre))];
function getBySlug(slug) {
	return CATALOG.find((s) => s.slug === slug || s.id === slug);
}
function searchCatalog(q) {
	const n = q.trim().toLowerCase();
	if (!n) return CATALOG;
	return CATALOG.filter((s) => s.title.toLowerCase().includes(n) || s.artist.toLowerCase().includes(n) || s.genre.toLowerCase().includes(n) || s.techniques.some((t) => t.includes(n)));
}
var K = {
	theme: "fretforge.theme",
	favs: "fretforge.favorites",
	recent: "fretforge.recent",
	user: "fretforge.user-tabs",
	ratings: "fretforge.ratings"
};
function readJson(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = localStorage.getItem(key);
		return raw ? JSON.parse(raw) : fallback;
	} catch {
		return fallback;
	}
}
function writeJson(key, value) {
	if (typeof window === "undefined") return;
	localStorage.setItem(key, JSON.stringify(value));
}
function loadTheme() {
	const t = readJson(K.theme, "stage");
	return t === "vintage" || t === "metal" || t === "acoustic" ? t : "stage";
}
function saveTheme(theme) {
	writeJson(K.theme, theme);
}
function loadFavorites() {
	return readJson(K.favs, []);
}
function toggleFavorite(id) {
	const curr = loadFavorites();
	const next = curr.includes(id) ? curr.filter((x) => x !== id) : [id, ...curr];
	writeJson(K.favs, next);
	return next;
}
function loadRecent() {
	return readJson(K.recent, []);
}
function pushRecent(id) {
	const next = [id, ...loadRecent().filter((x) => x !== id)].slice(0, 16);
	writeJson(K.recent, next);
}
function loadUserTabs() {
	return readJson(K.user, []);
}
function saveUserTab(tab) {
	const rest = loadUserTabs().filter((t) => t.id !== tab.id);
	writeJson(K.user, [tab, ...rest]);
}
function deleteUserTab(id) {
	writeJson(K.user, loadUserTabs().filter((t) => t.id !== id));
}
function findTab(idOrSlug) {
	return loadUserTabs().find((t) => t.id === idOrSlug || t.slug === idOrSlug) || CATALOG.find((t) => t.id === idOrSlug || t.slug === idOrSlug);
}
var ThemeCtx = (0, import_react.createContext)({
	theme: "stage",
	setTheme: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)("stage");
	(0, import_react.useEffect)(() => {
		const t = loadTheme();
		setThemeState(t);
		document.documentElement.dataset.theme = t;
	}, []);
	const setTheme = (t) => {
		setThemeState(t);
		saveTheme(t);
		document.documentElement.dataset.theme = t;
	};
	const value = (0, import_react.useMemo)(() => ({
		theme,
		setTheme
	}), [theme]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeCtx.Provider, {
		value,
		children
	});
}
function useTheme() {
	return (0, import_react.useContext)(ThemeCtx);
}
var styles_default = "/assets/styles-Bz1IF7Jd.css";
var APP_NAME = "FretForge";
var Route$7 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Premium guitar tabs, a workshop editor, and a stage-ready tuner."
			},
			{
				name: "theme-color",
				content: "#0A0A0A"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Oswald:wght@400;500;600;700&family=Sora:wght@400;500;600&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		"data-theme": "stage",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$6 = () => import("./routes--Ey1QpL5.mjs");
var Route$6 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./chords-Cy9x6KSC.mjs");
var Route$5 = createFileRoute("/chords")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./forge-BZ2ckqD9.mjs");
var Route$4 = createFileRoute("/forge")({
	validateSearch: (s) => ({ q: typeof s.q === "string" ? s.q : "" }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./my-rFN67wLY.mjs");
var Route$3 = createFileRoute("/my")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./tuner-CZ7soJir.mjs");
var Route$2 = createFileRoute("/tuner")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./workshop-BhKSHRT2.mjs");
var Route$1 = createFileRoute("/workshop")({
	validateSearch: (s) => ({ id: typeof s.id === "string" ? s.id : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./tab._slug-BzuSPJq4.mjs");
var Route = createFileRoute("/tab/$slug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	ChordsRoute: Route$5.update({
		id: "/chords",
		path: "/chords",
		getParentRoute: () => Route$7
	}),
	ForgeRoute: Route$4.update({
		id: "/forge",
		path: "/forge",
		getParentRoute: () => Route$7
	}),
	MyRoute: Route$3.update({
		id: "/my",
		path: "/my",
		getParentRoute: () => Route$7
	}),
	TunerRoute: Route$2.update({
		id: "/tuner",
		path: "/tuner",
		getParentRoute: () => Route$7
	}),
	WorkshopRoute: Route$1.update({
		id: "/workshop",
		path: "/workshop",
		getParentRoute: () => Route$7
	}),
	TabSlugRoute: Route.update({
		id: "/tab/$slug",
		path: "/tab/$slug",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { searchCatalog as _, useTheme as a, loadFavorites as c, pushRecent as d, saveUserTab as f, getBySlug as g, GENRES as h, Route$4 as i, loadRecent as l, CATALOG as m, Route as n, deleteUserTab as o, toggleFavorite as p, Route$1 as r, findTab as s, router_exports as t, loadUserTabs as u };
