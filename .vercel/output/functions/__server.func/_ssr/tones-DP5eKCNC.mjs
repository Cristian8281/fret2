//#region node_modules/.nitro/vite/services/ssr/assets/tones-DP5eKCNC.js
/** The only labels the tone sliders and shared preset knobs are allowed to show. */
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
		label: "Reverb"
	}
];
var PLAYBACK_KNOB_LABELS = new Map(PLAYBACK_KNOBS.map((knob) => [knob.id, knob.label]));
/** Shared knobs take their label from PLAYBACK_KNOBS. Other knobs keep their own name. */
function playbackKnobLabel(id) {
	return PLAYBACK_KNOB_LABELS.get(id);
}
function knob(id, value, ownLabel) {
	return {
		id,
		value,
		label: playbackKnobLabel(id) ?? ownLabel ?? id
	};
}
var TONE_PATCHES = [
	{
		id: "edge-crunch",
		name: "Edge crunch",
		use: "Verse rhythm, Plexi-style",
		amp: "JCM / plexi",
		chain: [
			"Tuner",
			"Overdrive",
			"Amp",
			"Delay",
			"Room"
		],
		knobs: [
			knob("gain", 4),
			knob("bass", 5),
			knob("mid", 6),
			knob("treble", 6),
			knob("drive", 3, "OD"),
			knob("delay", 2),
			knob("reverb", 3)
		]
	},
	{
		id: "tight-high-gain",
		name: "Tight high gain",
		use: "Palm mutes, modern metal",
		amp: "5150 / dual rec",
		chain: [
			"Noise gate",
			"OD into amp",
			"Amp",
			"Cab IR"
		],
		knobs: [
			knob("gain", 8),
			knob("bass", 4),
			knob("mid", 3),
			knob("treble", 7),
			knob("drive", 6, "OD"),
			knob("delay", 1),
			knob("reverb", 2)
		]
	},
	{
		id: "edge-of-breakup",
		name: "Edge of breakup",
		use: "Blues, dynamic picking",
		amp: "Deluxe / AC30",
		chain: [
			"Compressor",
			"Light OD",
			"Amp",
			"Spring"
		],
		knobs: [
			knob("gain", 3),
			knob("bass", 5),
			knob("mid", 5),
			knob("treble", 5),
			knob("drive", 2, "OD"),
			knob("delay", 2),
			knob("reverb", 4)
		]
	},
	{
		id: "fuzz-face",
		name: "Fuzz stack",
		use: "Leads that bloom",
		amp: "Clean platform",
		chain: [
			"Fuzz",
			"EQ",
			"Amp",
			"Tape delay"
		],
		knobs: [
			knob("gain", 7),
			knob("bass", 6),
			knob("mid", 4),
			knob("treble", 4),
			knob("drive", 6, "Level"),
			knob("delay", 4),
			knob("reverb", 3)
		]
	},
	{
		id: "ambient-wash",
		name: "Ambient wash",
		use: "Pads, volume swells",
		amp: "Clean + headroom",
		chain: [
			"Compressor",
			"Amp",
			"Shimmer",
			"Long delay"
		],
		knobs: [
			knob("gain", 2),
			knob("bass", 6),
			knob("mid", 4),
			knob("treble", 6),
			knob("drive", 5, "Comp"),
			knob("delay", 8),
			knob("reverb", 8)
		]
	},
	{
		id: "funk-clean",
		name: "Funk clean",
		use: "Chicken pickin', 16ths",
		amp: "Twin / JC-120",
		chain: [
			"Comp",
			"Wah optional",
			"Amp",
			"Light chorus"
		],
		knobs: [
			knob("gain", 2),
			knob("bass", 4),
			knob("mid", 6),
			knob("treble", 7),
			knob("drive", 5, "Comp"),
			knob("delay", 1),
			knob("reverb", 2)
		]
	}
];
function toneForSong(title, artist, genre) {
	const hay = `${title} ${artist} ${genre}`.toLowerCase();
	const pick = (id) => TONE_PATCHES.find((p) => p.id === id) ?? TONE_PATCHES[0];
	if (/sabbath|iommi|iron man|paranoid/.test(hay)) return pick("edge-crunch");
	if (/classic rock|deep purple|led zeppelin|guns n|ac\/dc|aerosmith|rolling stones|smoke on the water/.test(hay)) return pick("edge-crunch");
	if (/fuzz|hendrix|cream/.test(hay)) return pick("fuzz-face");
	if (/funk|prince/.test(hay)) return pick("funk-clean");
	if (/ambient|shoegaze/.test(hay)) return pick("ambient-wash");
	if (/blues|clapton|srv|bb king/.test(hay)) return pick("edge-of-breakup");
	if (/acoustic|folk/.test(hay)) return pick("edge-of-breakup");
	if (/grunge|nirvana|come as you are/.test(hay)) return pick("fuzz-face");
	if (/seven nation|white stripes/.test(hay)) return pick("edge-of-breakup");
	if (/slipknot|sandman|metallica|megadeth|pantera/.test(hay)) return pick("tight-high-gain");
	if (/post-hardcore|dance gavin|math/.test(hay)) return pick("tight-high-gain");
	if (/metal/.test(hay)) return pick("edge-crunch");
	return TONE_PATCHES[0];
}
//#endregion
export { TONE_PATCHES as n, toneForSong as r, PLAYBACK_KNOBS as t };
