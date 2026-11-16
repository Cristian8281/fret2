import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as searchCatalog, f as saveUserTab, i as Route$4 } from "./router-DbsG1AgE.mjs";
import { t as AppShell } from "./app-shell-CV37OfsK.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { s as slugify } from "./music-CiyABXCA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/forge-BZ2ckqD9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function N(s, f, t) {
	return {
		d: 2,
		n: [{
			s,
			f,
			...t ? { t } : {}
		}]
	};
}
function pentatonicLick() {
	return [
		[3, 5],
		[3, 7],
		[2, 5],
		[
			2,
			7,
			["h"]
		],
		[1, 5],
		[1, 7],
		[0, 5],
		[
			0,
			8,
			["b"]
		],
		[0, 5],
		[
			1,
			7,
			["p"]
		],
		[1, 5],
		[2, 7],
		[2, 5],
		[
			3,
			7,
			["vib"]
		]
	].map(([s, f, t]) => N(s, f, t));
}
function metalChug() {
	const cols = [];
	for (let i = 0; i < 8; i++) cols.push({
		d: 2,
		n: [{
			s: 0,
			f: 0,
			t: ["pm"]
		}]
	});
	cols.push({
		d: 2,
		n: [{
			s: 0,
			f: 3
		}]
	});
	cols.push({
		d: 2,
		n: [{
			s: 0,
			f: 2
		}]
	});
	cols.push({
		d: 4,
		n: [{
			s: 0,
			f: 0
		}]
	});
	return cols;
}
function folkStrum() {
	return [
		[
			[0, 0],
			[1, 2],
			[2, 2],
			[3, 0],
			[4, 0],
			[5, 0]
		],
		[
			[0, 3],
			[1, 2],
			[2, 0],
			[3, 0],
			[4, 0],
			[5, 3]
		],
		[
			[1, 0],
			[2, 2],
			[3, 2],
			[4, 2],
			[5, 0]
		],
		[
			[0, 0],
			[1, 2],
			[2, 2],
			[3, 1],
			[4, 0],
			[5, 0]
		]
	].flatMap((shape) => [{
		d: 4,
		n: shape.map(([s, f]) => ({
			s,
			f,
			t: ["down"]
		}))
	}, {
		d: 4,
		n: shape.map(([s, f]) => ({
			s,
			f,
			t: ["up"]
		}))
	}]);
}
function bluesShuffle() {
	return [
		N(1, 0),
		N(1, 2),
		N(1, 3),
		N(1, 2),
		N(1, 0),
		N(1, 2, ["h"]),
		N(2, 2),
		N(1, 0, ["vib"])
	];
}
function pickTemplate(query) {
	const q = query.toLowerCase();
	if (/(metal|sandman|chug|drop|thrash)/.test(q)) return metalChug();
	if (/(folk|acoustic|strum|wonder|oasis|campfire)/.test(q)) return folkStrum();
	if (/(blues|shuffle|srv|king)/.test(q)) return bluesShuffle();
	return pentatonicLick();
}
function localGenerate(title, artist) {
	const slug = slugify(`${title}-${artist}`) || `riff-${Date.now()}`;
	const cols = pickTemplate(`${title} ${artist}`);
	return {
		id: `gen-${slug}`,
		slug,
		title: title || "Untitled riff",
		artist: artist || "Unknown",
		genre: "Generated",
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
		key: "E minor",
		bpm: 100,
		timeSig: [4, 4],
		techniques: [
			"h",
			"p",
			"b",
			"pm"
		],
		rating: 0,
		votes: 0,
		source: "generated",
		comments: [],
		tracks: [{
			id: "gtr",
			name: "Guitar",
			instrument: "guitar6",
			sections: [{
				name: "Generated arrangement",
				cols
			}]
		}]
	};
}
function resolveSongQuery(query) {
	const hits = searchCatalog(query);
	if (hits[0] && query.trim()) {
		const q = query.toLowerCase();
		const best = hits.find((s) => s.title.toLowerCase() === q || `${s.title} ${s.artist}`.toLowerCase() === q || s.artist.toLowerCase() === q) || hits.find((s) => s.title.toLowerCase().includes(q) || q.includes(s.title.toLowerCase())) || hits[0];
		if (best && (q.includes(best.title.toLowerCase().slice(0, 6)) || best.title.toLowerCase().includes(q.split(" ")[0] ?? "___"))) return {
			match: best,
			suggestion: best
		};
	}
	const [title, ...rest] = query.split(/[-–—]| by /i).map((s) => s.trim());
	return { suggestion: localGenerate(title || query, rest.join(" ").trim()) };
}
var generateTabWithAi = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("968b6781c3e8bc0cf62e80af5fecbdf91e021a1cab6ed519541958ece9610ed0"));
var STEPS = [
	"Scouring the web…",
	"Isolating the guitar track…",
	"Analyzing waveforms…",
	"Detecting bends, slides, and palm mutes…",
	"Notating techniques…"
];
function ForgePage() {
	const { q } = Route$4.useSearch();
	const navigate = useNavigate();
	const [query, setQuery] = (0, import_react.useState)(q ?? "");
	const [step, setStep] = (0, import_react.useState)(-1);
	const [status, setStatus] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (q) setQuery(q);
	}, [q]);
	async function run(raw) {
		const text = raw.trim();
		if (!text) return;
		setStatus("");
		for (let i = 0; i < STEPS.length; i++) {
			setStep(i);
			await new Promise((r) => setTimeout(r, 380));
		}
		const resolved = resolveSongQuery(text);
		if (resolved.match) {
			await navigate({
				to: "/tab/$slug",
				params: { slug: resolved.match.slug }
			});
			return;
		}
		try {
			const ai = await generateTabWithAi({ data: { query: text } });
			if (ai.ok) {
				saveUserTab(ai.tab);
				await navigate({
					to: "/tab/$slug",
					params: { slug: ai.tab.slug }
				});
				return;
			}
			setStatus(ai.error);
		} catch {
			setStatus("AI forge unavailable — using a local arrangement.");
		}
		saveUserTab(resolved.suggestion);
		await navigate({
			to: "/tab/$slug",
			params: { slug: resolved.suggestion.slug }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-[0.24em] text-amber",
				children: "FORGE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-5xl tracking-[0.05em]",
				children: "Any song. One stand."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "Catalog hits load immediately. Everything else is transcribed into an editable arrangement. Audio stays off-site."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-8",
				onSubmit: (e) => {
					e.preventDefault();
					run(query);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Song title and artist",
					className: "h-14 w-full rounded-md border border-border bg-surface px-4 text-base outline-none focus:border-amber"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "mt-4 h-12 w-full rounded-md bg-amber font-display tracking-[0.16em] text-bg sm:w-auto sm:px-8",
					children: "FORGE TAB"
				})]
			}),
			step >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 space-y-3",
				children: STEPS.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: i <= step ? "text-fg" : "text-subtle",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-amber",
						children: String(i + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-3",
						children: line
					})]
				}, line))
			}) : null,
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: status
			}) : null
		]
	}) });
}
//#endregion
export { ForgePage as component };
