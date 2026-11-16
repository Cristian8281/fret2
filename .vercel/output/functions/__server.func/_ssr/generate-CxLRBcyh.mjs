import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { s as slugify } from "./music-CiyABXCA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/generate-CxLRBcyh.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var generateTabWithAi_createServerFn_handler = createServerRpc({
	id: "968b6781c3e8bc0cf62e80af5fecbdf91e021a1cab6ed519541958ece9610ed0",
	name: "generateTabWithAi",
	filename: "src/lib/fretforge/generate.ts"
}, (opts) => generateTabWithAi.__executeServer(opts));
var generateTabWithAi = createServerFn({ method: "POST" }).validator((input) => input).handler(generateTabWithAi_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI is not available"
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 900,
			temperature: .4,
			messages: [{
				role: "system",
				content: "You write guitar tablature as compact JSON only. No markdown. Schema: {title, artist, genre, key, bpm, capo, tuning: string[6] like E2 A2 D3 G3 B3 E4, difficulty:1-5, sections:[{name, notes:[{s:0-5 lowE=0, f:fret, d:duration16ths, t?: techniques from h|p|b|r|su|sd|vib|pm|nh|t|x }]}]}. Keep under 40 notes. Educational excerpt only."
			}, {
				role: "user",
				content: `Guitar tab excerpt for: ${data.query}`
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `xAI API error ${res.status}`
	};
	const text = (await res.json()).choices[0]?.message.content ?? "";
	const jsonStart = text.indexOf("{");
	const jsonEnd = text.lastIndexOf("}");
	if (jsonStart < 0 || jsonEnd < 0) return {
		ok: false,
		error: "Could not parse tab"
	};
	try {
		const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));
		const slug = slugify(`${parsed.title ?? data.query}-${parsed.artist ?? "tab"}`) || `ai-${Date.now()}`;
		const tab = {
			id: `ai-${slug}`,
			slug,
			title: parsed.title || data.query,
			artist: parsed.artist || "Transcription",
			genre: parsed.genre || "Generated",
			difficulty: Math.min(5, Math.max(1, parsed.difficulty ?? 2)),
			tuning: parsed.tuning?.length === 6 ? parsed.tuning : [
				"E2",
				"A2",
				"D3",
				"G3",
				"B3",
				"E4"
			],
			capo: parsed.capo ?? 0,
			key: parsed.key || "E minor",
			bpm: parsed.bpm || 100,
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
				sections: (parsed.sections ?? []).map((sec, i) => ({
					name: sec.name || `Section ${i + 1}`,
					cols: (sec.notes ?? []).map((n) => ({
						d: Math.max(1, n.d ?? 2),
						n: [{
							s: Math.min(5, Math.max(0, n.s)),
							f: Math.max(0, n.f),
							t: n.t,
							bTo: n.bTo
						}]
					}))
				}))
			}]
		};
		if (!tab.tracks[0]?.sections[0]?.cols.length) return {
			ok: false,
			error: "Empty tab"
		};
		return {
			ok: true,
			tab
		};
	} catch {
		return {
			ok: false,
			error: "Could not parse tab"
		};
	}
});
//#endregion
export { generateTabWithAi_createServerFn_handler };
