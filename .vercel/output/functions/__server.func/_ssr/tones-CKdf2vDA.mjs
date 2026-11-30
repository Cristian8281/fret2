//#region node_modules/.nitro/vite/services/ssr/assets/tones-CKdf2vDA.js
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
			{
				id: "gain",
				label: "Gain",
				value: 4
			},
			{
				id: "bass",
				label: "Bass",
				value: 5
			},
			{
				id: "mid",
				label: "Mid",
				value: 6
			},
			{
				id: "treble",
				label: "Treble",
				value: 6
			},
			{
				id: "drive",
				label: "OD",
				value: 3
			},
			{
				id: "delay",
				label: "Delay",
				value: 2
			},
			{
				id: "reverb",
				label: "Verb",
				value: 3
			}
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
			{
				id: "gain",
				label: "Gain",
				value: 8
			},
			{
				id: "bass",
				label: "Bass",
				value: 4
			},
			{
				id: "mid",
				label: "Mid",
				value: 3
			},
			{
				id: "treble",
				label: "Treble",
				value: 7
			},
			{
				id: "drive",
				label: "OD",
				value: 6
			},
			{
				id: "delay",
				label: "Delay",
				value: 1
			},
			{
				id: "reverb",
				label: "Verb",
				value: 2
			}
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
			{
				id: "gain",
				label: "Gain",
				value: 3
			},
			{
				id: "bass",
				label: "Bass",
				value: 5
			},
			{
				id: "mid",
				label: "Mid",
				value: 5
			},
			{
				id: "treble",
				label: "Treble",
				value: 5
			},
			{
				id: "drive",
				label: "OD",
				value: 2
			},
			{
				id: "delay",
				label: "Delay",
				value: 2
			},
			{
				id: "reverb",
				label: "Verb",
				value: 4
			}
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
			{
				id: "gain",
				label: "Fuzz",
				value: 7
			},
			{
				id: "bass",
				label: "Bass",
				value: 6
			},
			{
				id: "mid",
				label: "Mid",
				value: 4
			},
			{
				id: "treble",
				label: "Treble",
				value: 4
			},
			{
				id: "drive",
				label: "Level",
				value: 6
			},
			{
				id: "delay",
				label: "Delay",
				value: 4
			},
			{
				id: "reverb",
				label: "Verb",
				value: 3
			}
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
			{
				id: "gain",
				label: "Gain",
				value: 2
			},
			{
				id: "bass",
				label: "Bass",
				value: 6
			},
			{
				id: "mid",
				label: "Mid",
				value: 4
			},
			{
				id: "treble",
				label: "Treble",
				value: 6
			},
			{
				id: "drive",
				label: "Comp",
				value: 5
			},
			{
				id: "delay",
				label: "Delay",
				value: 8
			},
			{
				id: "reverb",
				label: "Verb",
				value: 8
			}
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
			{
				id: "gain",
				label: "Gain",
				value: 2
			},
			{
				id: "bass",
				label: "Bass",
				value: 4
			},
			{
				id: "mid",
				label: "Mid",
				value: 6
			},
			{
				id: "treble",
				label: "Treble",
				value: 7
			},
			{
				id: "drive",
				label: "Comp",
				value: 5
			},
			{
				id: "delay",
				label: "Delay",
				value: 1
			},
			{
				id: "reverb",
				label: "Verb",
				value: 2
			}
		]
	}
];
function toneForSong(title, artist, genre) {
	const hay = `${title} ${artist} ${genre}`.toLowerCase();
	const pick = (id) => TONE_PATCHES.find((p) => p.id === id) ?? TONE_PATCHES[0];
	if (/metal|slipknot|sabbath|sandman/.test(hay)) return pick("tight-high-gain");
	if (/fuzz|hendrix|cream/.test(hay)) return pick("fuzz-face");
	if (/funk|prince/.test(hay)) return pick("funk-clean");
	if (/ambient|shoegaze/.test(hay)) return pick("ambient-wash");
	if (/blues|clapton|srv|bb king/.test(hay)) return pick("edge-of-breakup");
	if (/acoustic|folk/.test(hay)) return pick("edge-of-breakup");
	if (/grunge|nirvana|come as you are/.test(hay)) return pick("fuzz-face");
	if (/seven nation|white stripes/.test(hay)) return pick("edge-of-breakup");
	if (/smoke|purple|classic rock/.test(hay)) return pick("edge-crunch");
	if (/post-hardcore|dance gavin|math/.test(hay)) return pick("tight-high-gain");
	return TONE_PATCHES[0];
}
//#endregion
export { toneForSong as n, TONE_PATCHES as t };
