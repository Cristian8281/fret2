import { o as __toESM } from "../_runtime.mjs";
import { X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { gn as BetterAuthError, wn as env, yn as defineErrorCodes } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/excerpts-BUGqVCc8.js
var TECHS = /* @__PURE__ */ new Set([
	"pm",
	"h",
	"p",
	"vib",
	"su",
	"sd"
]);
/** A token is one 16th, or `note*n` for one attack held n 16ths. Repeated frets are separate picks. */
function grid(spec, fallbackString = 0) {
	const cols = [];
	for (const raw of spec.split(/\s+/)) {
		if (!raw || raw === "|") continue;
		const held = raw.match(/^(.*)\*(\d+)$/);
		const body = held?.[1] || raw;
		const d = held ? Number(held[2]) : 1;
		const notes = body === "." || body === "r" ? [] : body.split("+").map((part) => parseNote(part, fallbackString));
		cols.push({
			d,
			n: notes
		});
	}
	return cols;
}
function parseNote(part, fallbackString) {
	const match = part.match(/^(?:(\d+):)?(\d+)(?:b(\d+))?(pm|h|p|vib|su|sd)?$/);
	if (!match) throw new Error(`Bad tab token ${part}`);
	const tech = match[4];
	const note = {
		s: match[1] ? Number(match[1]) : fallbackString,
		f: Number(match[2])
	};
	if (match[3]) note.bTo = Number(match[3]);
	if (tech && TECHS.has(tech)) note.t = [tech];
	return note;
}
function eighths(spec, fallbackString = 0) {
	return grid(spec.split(/\s+/).filter((token) => token && token !== "|").map((token) => token.includes("*") ? token : `${token}*2`).join(" "), fallbackString);
}
/** Silent bars that keep a resting track the same length as the others. */
function restBars(bars, sixteenthsPerBar = 16) {
	return grid(`.*${bars * sixteenthsPerBar}`);
}
function sixteenthsPerBar(timeSig) {
	return timeSig[0] * (16 / timeSig[1]);
}
/** One shape ringing for `bars` bars. 4/4 is 16 sixteenths; 6/8 is 12. */
function holdBars(shape, bars, sixteenthsPerBar = 16) {
	return grid(`${shape}*${bars * sixteenthsPerBar}`);
}
/** Split one bar across the shapes so the durations add up to a whole bar. */
function fitBar(shapes, sixteenthsPerBar = 16) {
	if (!shapes.length) return [];
	const base = Math.floor(sixteenthsPerBar / shapes.length);
	let extra = sixteenthsPerBar - base * shapes.length;
	const cols = [];
	for (const shape of shapes) {
		const d = base + (extra > 0 ? 1 : 0);
		if (extra > 0) extra -= 1;
		cols.push(...grid(`${shape}*${d}`));
	}
	return cols;
}
function times(cols, count) {
	const out = [];
	for (let i = 0; i < count; i++) out.push(...cols.map((col) => ({
		d: col.d,
		n: col.n.map((note) => ({
			...note,
			t: note.t ? [...note.t] : void 0
		}))
	})));
	return out;
}
function section(name, cols, accuracy, bpm) {
	return {
		name,
		cols,
		accuracy,
		...bpm ? { bpm } : {}
	};
}
function makeSong(song) {
	return {
		...song,
		rating: 0,
		votes: 0,
		source: "catalog",
		excerpt: false,
		comments: []
	};
}
function guitar(opts) {
	return {
		id: opts.id,
		name: opts.name,
		instrument: "guitar6",
		tone: opts.tone,
		sections: opts.sections,
		tuning: opts.tuning,
		capo: opts.capo,
		muted: opts.muted,
		accuracy: opts.accuracy,
		accuracyNote: opts.accuracyNote
	};
}
/** Tempos checked against published groove listings, then written in 16ths so playback matches. */
var STD$1 = [
	"E2",
	"A2",
	"D3",
	"G3",
	"B3",
	"E4"
];
var HALF = [
	"D#2",
	"G#2",
	"C#3",
	"F#3",
	"A#3",
	"D#4"
];
var DROP_D = [
	"D2",
	"A2",
	"D3",
	"G3",
	"B3",
	"E4"
];
var minor = (tonic) => [
	0,
	2,
	3,
	5,
	7,
	8,
	10
].map((step) => (tonic + step) % 12);
var major = (tonic) => [
	0,
	2,
	4,
	5,
	7,
	9,
	11
].map((step) => (tonic + step) % 12);
var dorian = (tonic) => [
	0,
	2,
	3,
	5,
	7,
	9,
	10
].map((step) => (tonic + step) % 12);
var RECORDINGS = {
	"seven-nation-army": {
		bpm: 124,
		tuning: STD$1,
		capo: 0,
		key: "E minor",
		timeSig: [4, 4],
		minBars: 64,
		scale: minor(4)
	},
	everlong: {
		bpm: 158,
		tuning: DROP_D,
		capo: 0,
		key: "D major",
		timeSig: [4, 4],
		minBars: 160,
		scale: [...major(2), 0]
	},
	"smoke-on-the-water": {
		bpm: 114,
		tuning: STD$1,
		capo: 0,
		key: "G minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [...minor(7), 1]
	},
	"come-as-you-are": {
		bpm: 120,
		tuning: HALF,
		capo: 0,
		key: "Eb minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [...minor(3), 4]
	},
	"enter-sandman": {
		bpm: 123,
		tuning: STD$1,
		capo: 0,
		key: "E minor",
		timeSig: [4, 4],
		minBars: 48,
		scale: [
			...minor(4),
			1,
			8
		]
	},
	"sweet-child-o-mine": {
		bpm: 125,
		tuning: HALF,
		capo: 0,
		key: "Db major",
		timeSig: [4, 4],
		minBars: 48,
		scale: [...major(1), 7]
	},
	wonderwall: {
		bpm: 87,
		tuning: STD$1,
		capo: 2,
		key: "F# minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [...minor(6), 8]
	},
	"iron-man": {
		bpm: 76,
		tuning: STD$1,
		capo: 0,
		key: "B minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [
			...minor(11),
			3,
			8
		]
	},
	"stairway-to-heaven": {
		bpm: 84,
		tuning: STD$1,
		capo: 0,
		key: "A minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [
			...minor(9),
			6,
			1
		]
	},
	"nothing-else-matters": {
		bpm: 69,
		tuning: STD$1,
		capo: 0,
		key: "E minor",
		timeSig: [6, 8],
		barSixteenths: [6, 12],
		minBars: 24,
		scale: minor(4)
	},
	"wish-you-were-here": {
		bpm: 60,
		tuning: STD$1,
		capo: 0,
		key: "G major",
		timeSig: [4, 4],
		minBars: 24,
		scale: major(7)
	},
	"hotel-california": {
		bpm: 74,
		tuning: STD$1,
		capo: 0,
		key: "B minor",
		timeSig: [4, 4],
		minBars: 32,
		scale: [...minor(11), 1]
	},
	blackbird: {
		bpm: 94,
		tuning: STD$1,
		capo: 0,
		key: "G major",
		timeSig: [4, 4],
		barSixteenths: [
			8,
			12,
			16
		],
		minBars: 24,
		scale: [
			...major(7),
			1,
			3,
			5,
			8,
			10
		]
	},
	greensleeves: {
		bpm: 72,
		tuning: STD$1,
		capo: 0,
		key: "E minor",
		timeSig: [6, 8],
		minBars: 16,
		scale: [...minor(4), 1]
	},
	"scarborough-fair": {
		bpm: 84,
		tuning: STD$1,
		capo: 0,
		key: "D dorian",
		timeSig: [3, 4],
		minBars: 16,
		scale: [...dorian(2), 1]
	},
	"house-of-the-rising-sun": {
		bpm: 80,
		tuning: STD$1,
		capo: 0,
		key: "A minor",
		timeSig: [6, 8],
		minBars: 16,
		scale: minor(9)
	},
	"sunshine-of-your-love": {
		bpm: 116,
		tuning: STD$1,
		capo: 0,
		key: "D mixolydian",
		timeSig: [4, 4],
		minBars: 64,
		scale: [
			2,
			4,
			5,
			6,
			7,
			8,
			9,
			11,
			0
		]
	},
	"free-fallin": {
		bpm: 84,
		tuning: STD$1,
		capo: 3,
		key: "F major",
		timeSig: [4, 4],
		minBars: 64,
		scale: major(5)
	},
	"back-in-black": {
		bpm: 93,
		tuning: STD$1,
		capo: 0,
		key: "E mixolydian",
		timeSig: [4, 4],
		minBars: 80,
		scale: [
			4,
			6,
			7,
			8,
			9,
			11,
			1,
			2
		]
	},
	"horse-with-no-name": {
		bpm: 126,
		tuning: STD$1,
		capo: 0,
		key: "E dorian",
		timeSig: [4, 4],
		minBars: 96,
		scale: dorian(4)
	}
};
/**
* Approved Everlong chart from the 2026-11-30 scout package.
* Original fret² transcription of the lesson shapes. Not a copied tab body.
* Dmaj7 and Bsus2 sit at frets 9–11. The one-bar third chord is Gsus2 at 5–7,
* the shape the lessons agree on, not a second 9th-position F#m7.
*/
function eighthHits(shape, count) {
	return eighths(Array.from({ length: count }, () => shape).join(" "));
}
function lowHighBar(low, high) {
	return eighths(Array.from({ length: 4 }, () => `${low} ${high}`).join(" "));
}
var dmaj7 = lowHighBar("0:0", "0:0+1:9+2:11+3:11");
var bsus2 = lowHighBar("0:9", "0:9+1:9+2:11+3:11");
var gsus2 = lowHighBar("0:5", "0:5+1:5+2:7+3:7");
var riff = [
	...times(dmaj7, 2),
	...times(bsus2, 2),
	...gsus2,
	...times(bsus2, 2)
];
function octave(aFret, gFret) {
	return `0:0+1:${aFret}+3:${gFret}`;
}
function threeEighths(shape) {
	return `${shape} ${shape} ${shape}`;
}
var climb = eighths([
	threeEighths(octave(4, 6)),
	threeEighths(octave(5, 7)),
	threeEighths(octave(7, 9)),
	`${octave(9, 11)} ${octave(9, 11)} ${octave(9, 11)}`,
	octave(9, 11),
	`${octave(10, 12)}su ${octave(10, 12)}`,
	octave(9, 11)
].join(" "));
var a5 = eighthHits("0:7+1:7+2:7+3:9", 8);
var pre = [...times([...climb, ...a5], 2), ...climb];
var b5 = eighthHits("0:9+1:9+2:9+3:11", 8);
var g5 = eighthHits("0:5+1:5+2:5+3:7", 8);
var d5 = eighthHits("0:0+1:0+2:0+3:2+4:3", 8);
var chorus = [
	...b5,
	...g5,
	...d5,
	...d5,
	...b5,
	...g5,
	...d5,
	...d5,
	...b5,
	...g5,
	...d5,
	...a5,
	...g5,
	...g5
];
var finalChorus = [
	...b5,
	...g5,
	...d5,
	...d5,
	...b5,
	...g5,
	...d5,
	...d5,
	...b5,
	...g5,
	...d5,
	...a5,
	...g5,
	...g5,
	...g5,
	...g5
];
var ring = eighthHits("0:0+1:9+2:11+3:11", 8);
var shortClimb = eighths([
	threeEighths(octave(4, 6)),
	threeEighths(octave(5, 7)),
	`${octave(7, 9)} ${octave(7, 9)}`
].join(" "));
function staccatoBar(shape) {
	return grid(Array.from({ length: 8 }, () => `${shape} .`).join(" "));
}
/** Verse lead: 9/11 staccato hook, then the Gsus2 move at 7/6. Not a G-string scale. */
var hook = [
	...times(staccatoBar("1:9+2:11+3:9"), 4),
	...staccatoBar("2:7+3:6"),
	...times(staccatoBar("1:9+2:11+3:9"), 2)
];
var held = [...grid("1:9+2:11+3:9*16"), ...grid(".*96")];
var sparse = grid("1:9+2:11+3:9 .*15");
var everlongAccuracyNote = "Drop D, no capo, 158 BPM, D major, 4/4. Intro and verses are the 7-bar Dmaj7 / Bsus2 / Gsus2 / Bsus2 shapes: Dmaj7 and Bsus2 at frets 9–11, Gsus2 at frets 5–7. Chorus is B5 G5 D5 D5, twice, then B5 G5 D5 A5 and two bars of G5. The final chorus holds four bars of G5. Every section stays needs-review until a guitarist checks the repeats against the record.";
var everlongCoverage = "Full album estimate: intro, verse, pre-chorus, chorus, second verse, pre-chorus, chorus, quiet bridge and rebuild, final chorus, and an outro that rings on Dmaj7.";
var everlongTracks = [guitar({
	id: "rhythm",
	name: "Rhythm Guitar",
	tone: "clean",
	tuning: DROP_D,
	accuracy: "needs-review",
	accuracyNote: "Intro and verses use the agreed 9th-position shapes. Chorus G5/A5 voicings stay contested. One track stays clean; the high-gain double is the lead part.",
	sections: [
		section("Intro", times(riff, 3), "needs-review"),
		section("Verse 1", times(riff, 2), "needs-review"),
		section("Interlude", riff, "needs-review"),
		section("Verse 2", times(riff, 2), "needs-review"),
		section("Pre-chorus", pre, "needs-review"),
		section("Chorus", chorus, "needs-review"),
		section("Interlude 2", riff, "needs-review"),
		section("Verse 3", times(riff, 2), "needs-review"),
		section("Pre-chorus 2", pre, "needs-review"),
		section("Chorus 2", chorus, "needs-review"),
		section("Quiet bridge", [
			...times(riff, 2),
			...times(climb, 4),
			...shortClimb
		], "needs-review"),
		section("Final chorus", finalChorus, "needs-review"),
		section("Outro", times(ring, 8), "needs-review")
	]
}), guitar({
	id: "lead",
	name: "Lead Guitar",
	tone: "distorted",
	tuning: DROP_D,
	accuracy: "needs-review",
	accuracyNote: "Each section has its own line: a held 9th-position overdub, the staccato 9/11 hook, octave doubles, the contested chorus chords, and a thin bridge. None of them is a repeated G-string scale.",
	sections: [
		section("Intro", times(held, 3), "needs-review"),
		section("Verse 1", times(hook, 2), "needs-review"),
		section("Interlude", held, "needs-review"),
		section("Verse 2", times(hook, 2), "needs-review"),
		section("Pre-chorus", pre, "needs-review"),
		section("Chorus", chorus, "needs-review"),
		section("Interlude 2", times(sparse, 7), "needs-review"),
		section("Verse 3", times(hook, 2), "needs-review"),
		section("Pre-chorus 2", pre, "needs-review"),
		section("Chorus 2", chorus, "needs-review"),
		section("Quiet bridge", [
			...times(sparse, 14),
			...times(climb, 4),
			...shortClimb
		], "needs-review"),
		section("Final chorus", finalChorus, "needs-review"),
		section("Outro", times(ring, 8), "needs-review")
	]
})];
/** Songs whose approved scout package replaces the hand-written chart in songs.ts. */
var APPROVED_CHARTS = { everlong: {
	slug: "everlong",
	tracks: everlongTracks,
	accuracyNote: everlongAccuracyNote,
	coverage: everlongCoverage
} };
/** The package wins. A stale songs.ts chart for the same slug is not what plays. */
function applyApprovedCharts(songs) {
	return songs.map((song) => {
		const pack = APPROVED_CHARTS[song.slug];
		if (!pack) return song;
		return {
			...song,
			tracks: pack.tracks,
			accuracy: "needs-review",
			accuracyNote: pack.accuracyNote,
			coverage: pack.coverage
		};
	});
}
var STD = [
	"E2",
	"A2",
	"D3",
	"G3",
	"B3",
	"E4"
];
function N(s, f) {
	return {
		s,
		f
	};
}
function C(d, ...n) {
	return {
		d,
		n
	};
}
var PITCH = {
	E2: [0, 0],
	G2: [0, 3],
	A2: [0, 5],
	B2: [1, 2],
	C3: [1, 3],
	D3: [2, 0],
	B3: [4, 0],
	C4: [4, 1],
	"C#4": [4, 2],
	D4: [4, 3],
	"D#4": [4, 4],
	E4: [5, 0],
	F4: [5, 1],
	"F#4": [5, 2],
	G4: [5, 3],
	A4: [5, 5],
	B4: [5, 7],
	C5: [5, 8],
	D5: [5, 10]
};
function line(notes) {
	return notes.map(([pitch, eighths]) => {
		if (pitch === ".") return C(eighths * 2);
		const at = PITCH[pitch];
		if (!at) throw new Error(pitch);
		return C(eighths * 2, N(at[0], at[1]));
	});
}
function bassBars(roots) {
	return roots.map((pitch) => {
		const at = PITCH[pitch];
		if (!at) throw new Error(pitch);
		return C(12, N(at[0], at[1]));
	});
}
var greensleeves = {
	id: "greensleeves",
	slug: "greensleeves",
	title: "Greensleeves",
	artist: "Traditional",
	genre: "Traditional",
	difficulty: 2,
	tuning: STD,
	capo: 0,
	key: "E minor",
	bpm: 72,
	timeSig: [6, 8],
	techniques: [],
	rating: 0,
	votes: 0,
	source: "catalog",
	excerpt: false,
	accuracy: "needs-review",
	accuracyNote: "E minor traditional tune in 6/8. Each strain is 8 bars, with the dotted cadence on the last bar.",
	coverage: "Full traditional tune, both strains, with a bass part.",
	license: "CC0",
	attribution: "Traditional melody and a bass line written for fret². CC0.",
	ownership: "Traditional / public domain",
	comments: [],
	tracks: [{
		id: "melody",
		name: "Melody",
		instrument: "guitar6",
		tuning: STD,
		capo: 0,
		tone: "acoustic",
		accuracy: "needs-review",
		accuracyNote: "Full melody, both strains, in E minor.",
		sections: [{
			name: "Strain A",
			accuracy: "needs-review",
			cols: line([
				["G4", 2],
				["A4", 1],
				["B4", 1.5],
				["C5", .5],
				["B4", 1],
				["A4", 2],
				["G4", 1],
				["F#4", 1],
				["E4", 2],
				["D4", 2],
				["E4", 1],
				["F#4", 1],
				["G4", 2],
				["E4", 2],
				["D#4", 1],
				["E4", 1],
				["F#4", 2],
				["G4", 2],
				["A4", 1],
				["B4", 1.5],
				["C5", .5],
				["B4", 1],
				["A4", 2],
				["F#4", 1],
				["D4", 1],
				["E4", 2],
				["F#4", 1],
				["D#4", 1],
				["B3", 2],
				["E4", 2],
				["E4", 6]
			])
		}, {
			name: "Strain B",
			accuracy: "needs-review",
			cols: line([
				["D5", 3],
				["D5", 1.5],
				["C5", .5],
				["B4", 1],
				["A4", 2],
				["G4", 1],
				["F#4", 1],
				["E4", 2],
				["D4", 2],
				["E4", 1],
				["F#4", 1],
				["G4", 2],
				["E4", 2],
				["D#4", 1],
				["E4", 1],
				["F#4", 2],
				["D5", 3],
				["D5", 1.5],
				["C5", .5],
				["B4", 1],
				["A4", 2],
				["G4", 1],
				["A4", 1],
				["B4", 2],
				["G4", 1],
				["F#4", 1],
				["E4", 1],
				["D#4", 1],
				["B3", 2],
				["E4", 6]
			])
		}]
	}, {
		id: "bass",
		name: "Bass",
		instrument: "guitar6",
		tuning: STD,
		capo: 0,
		tone: "acoustic",
		accuracy: "needs-review",
		accuracyNote: "One root per bar under the melody. Not a separate historical bass part.",
		sections: [{
			name: "Strain A",
			accuracy: "needs-review",
			cols: bassBars([
				"E2",
				"D3",
				"C3",
				"B2",
				"E2",
				"D3",
				"B2",
				"E2"
			])
		}, {
			name: "Strain B",
			accuracy: "needs-review",
			cols: bassBars([
				"G2",
				"D3",
				"E2",
				"B2",
				"G2",
				"D3",
				"B2",
				"E2"
			])
		}]
	}]
};
var SCARBOROUGH = [
	["D4", 4],
	["D4", 2],
	["A4", 2],
	["A4", 2],
	["A4", 2],
	["E4", 3],
	["F4", 1],
	["E4", 2],
	["D4", 6],
	[".", 2],
	["A4", 2],
	["C5", 2],
	["D5", 4],
	["C5", 2],
	["A4", 2],
	["B4", 2],
	["G4", 2],
	["A4", 6],
	["D5", 2],
	["D5", 2],
	["D5", 2],
	["C5", 4],
	["A4", 2],
	["A4", 2],
	["G4", 2],
	["F4", 2],
	["E4", 6],
	["D4", 4],
	["A4", 2],
	["G4", 4],
	["F4", 2],
	["E4", 2],
	["D4", 2],
	["C4", 2],
	["D4", 6]
];
function shape(d, frets) {
	const notes = [];
	frets.forEach((f, s) => {
		if (f !== "x") notes.push(N(s, f));
	});
	return C(d, ...notes);
}
var DM = [
	"x",
	"x",
	0,
	2,
	3,
	1
];
var C_D = [
	"x",
	3,
	2,
	0,
	1,
	0
];
var D_FIRST = [
	DM,
	DM,
	C_D,
	DM,
	[
		"x",
		"x",
		3,
		2,
		1,
		1
	],
	DM,
	[
		3,
		2,
		0,
		0,
		0,
		3
	],
	DM
];
var D_SECOND = [
	DM,
	C_D,
	DM,
	C_D,
	DM,
	C_D,
	C_D,
	DM
];
var CAPO_AM = "x02210";
var CAPO_G = "320003";
var CAPO_C = "x32010";
var CAPO_FIRST = [
	CAPO_AM,
	CAPO_AM,
	CAPO_G,
	CAPO_AM,
	CAPO_C,
	CAPO_AM,
	"xx0232",
	CAPO_AM
];
var CAPO_SECOND = [
	CAPO_AM,
	CAPO_C,
	CAPO_G,
	CAPO_AM,
	CAPO_AM,
	CAPO_G,
	CAPO_G,
	CAPO_AM
];
function fretsOf(shape) {
	return shape.split("").map((ch) => ch === "x" ? "x" : Number(ch));
}
function fingerBar(frets) {
	const voiced = frets.flatMap((fret, string) => fret === "x" ? [] : [[string, fret]]);
	const bass = voiced[0];
	const mid = voiced[1] ?? bass;
	const high = voiced[voiced.length - 1] ?? bass;
	if (!bass || !mid || !high) return [];
	return [
		bass,
		mid,
		high,
		mid,
		high,
		mid
	].map(([string, fret]) => C(2, N(string, fret)));
}
function splitTune(cols) {
	let acc = 0;
	let split = cols.length;
	for (let i = 0; i < cols.length; i++) {
		acc += cols[i].d;
		if (acc === 96) {
			split = i + 1;
			break;
		}
	}
	return [{
		name: "First half",
		cols: cols.slice(0, split),
		accuracy: "needs-review"
	}, {
		name: "Second half",
		cols: cols.slice(split),
		accuracy: "needs-review"
	}];
}
var scarborough = {
	id: "scarborough-fair",
	slug: "scarborough-fair",
	title: "Scarborough Fair",
	artist: "Traditional",
	genre: "Traditional",
	difficulty: 2,
	tuning: STD,
	capo: 0,
	key: "D dorian",
	bpm: 84,
	timeSig: [3, 4],
	techniques: [],
	rating: 0,
	votes: 0,
	source: "catalog",
	excerpt: false,
	accuracy: "needs-review",
	accuracyNote: "D dorian. The opening bar is long-short, bar 3 is dotted, and the tonic chord is D minor so it matches the F natural in the melody.",
	coverage: "Full 16-bar traditional tune, plus two guitar parts.",
	license: "CC BY 4.0",
	attribution: "Traditional melody. Chord parts written for fret². CC BY 4.0.",
	ownership: "Traditional / public domain",
	comments: [],
	tracks: [
		{
			id: "melody",
			name: "Melody",
			instrument: "guitar6",
			tuning: STD,
			capo: 0,
			tone: "acoustic",
			accuracy: "needs-review",
			accuracyNote: "Opening through the return to D. Plain 3/4 rhythm.",
			sections: splitTune(line(SCARBOROUGH))
		},
		{
			id: "chords",
			name: "Chords in D",
			instrument: "guitar6",
			tuning: STD,
			capo: 0,
			tone: "acoustic",
			accuracy: "needs-review",
			accuracyNote: "One chord per bar in D, so it can play with the melody.",
			sections: [{
				name: "First half",
				accuracy: "needs-review",
				cols: D_FIRST.map((chord) => shape(12, chord))
			}, {
				name: "Second half",
				accuracy: "needs-review",
				cols: D_SECOND.map((chord) => shape(12, chord))
			}]
		},
		{
			id: "capo7",
			name: "Capo 7 shapes",
			instrument: "guitar6",
			tuning: STD,
			capo: 7,
			tone: "acoustic",
			muted: true,
			accuracy: "needs-review",
			accuracyNote: "Capo 7, Am-family shapes, as a separate guitar part. Solo this track to hear it. The recorded fingerpicking is not written.",
			sections: [{
				name: "First half",
				accuracy: "needs-review",
				cols: CAPO_FIRST.flatMap((chord) => fingerBar(fretsOf(chord)))
			}, {
				name: "Second half",
				accuracy: "needs-review",
				cols: CAPO_SECOND.flatMap((chord) => fingerBar(fretsOf(chord)))
			}]
		}
	]
};
function pima(spec) {
	const [p, i, m, a] = spec;
	if (!p || !i || !m || !a) return [];
	return [
		p,
		i,
		m,
		a,
		m,
		i
	].map(([s, f]) => C(2, N(s, f)));
}
var HOUSE = {
	Am: [
		[1, 0],
		[3, 2],
		[4, 1],
		[5, 0]
	],
	C: [
		[1, 3],
		[3, 0],
		[4, 1],
		[5, 0]
	],
	D: [
		[2, 0],
		[3, 2],
		[4, 3],
		[5, 2]
	],
	F: [
		[2, 3],
		[3, 2],
		[4, 1],
		[5, 1]
	],
	E: [
		[0, 0],
		[3, 1],
		[4, 0],
		[5, 0]
	],
	Dm: [
		[2, 0],
		[3, 2],
		[4, 3],
		[5, 1]
	]
};
var HOUSE_CYCLE = [
	"Am",
	"C",
	"D",
	"F",
	"Am",
	"C",
	"E",
	"E",
	"Am",
	"C",
	"D",
	"F",
	"Am",
	"E",
	"Am",
	"E"
];
var HOUSE_BLOCK = {
	Am: [
		"x",
		0,
		2,
		2,
		1,
		0
	],
	C: [
		"x",
		3,
		2,
		0,
		1,
		0
	],
	D: [
		"x",
		"x",
		0,
		2,
		3,
		2
	],
	F: [
		1,
		3,
		3,
		2,
		1,
		1
	],
	E: [
		0,
		2,
		2,
		1,
		0,
		0
	],
	Dm: [
		"x",
		"x",
		0,
		2,
		3,
		1
	]
};
var HOUSE_OUTRO = [
	"Am",
	"Dm",
	"Am",
	"Dm",
	"Am",
	"Dm",
	"Am",
	"Am"
];
function houseFinger() {
	return HOUSE_CYCLE.flatMap((name) => pima(HOUSE[name]));
}
var risingSun = {
	id: "house-of-the-rising-sun",
	slug: "house-of-the-rising-sun",
	title: "House of the Rising Sun",
	artist: "Traditional",
	genre: "Traditional",
	difficulty: 2,
	tuning: STD,
	capo: 0,
	key: "A minor",
	bpm: 80,
	timeSig: [6, 8],
	techniques: [],
	rating: 0,
	votes: 0,
	source: "catalog",
	excerpt: false,
	accuracy: "needs-review",
	accuracyNote: "Full verse cycle twice. Fingerstyle is p-i-m-a-m-i on Am x02210, C x32010, D xx0232, F xx3211, and E. The older block voicing, including the full F, is a muted alternate track.",
	coverage: "Two full verse cycles. The lyric repeats this harmony.",
	license: "CC BY-SA 4.0",
	attribution: "Traditional changes. Fingerstyle and the alternate voicing written for fret². CC BY-SA 4.0.",
	ownership: "Traditional / public domain",
	comments: [],
	tracks: [{
		id: "finger",
		name: "Fingerstyle",
		instrument: "guitar6",
		tuning: STD,
		capo: 0,
		tone: "acoustic",
		accuracy: "needs-review",
		accuracyNote: "p-i-m-a-m-i on the root-position shapes, verse cycle twice.",
		sections: [
			{
				name: "Verse",
				accuracy: "needs-review",
				cols: houseFinger()
			},
			{
				name: "Verse again",
				accuracy: "needs-review",
				cols: houseFinger()
			},
			{
				name: "Outro",
				accuracy: "needs-review",
				cols: HOUSE_OUTRO.flatMap((name) => pima(HOUSE[name]))
			}
		]
	}, {
		id: "blocks",
		name: "Block chords",
		instrument: "guitar6",
		tuning: STD,
		capo: 0,
		tone: "acoustic",
		muted: true,
		accuracy: "needs-review",
		accuracyNote: "The same changes as held 6-string shapes, including the full F barre. Solo this track to hear it alone.",
		sections: [
			{
				name: "Verse",
				accuracy: "needs-review",
				cols: HOUSE_CYCLE.map((name) => shape(12, HOUSE_BLOCK[name]))
			},
			{
				name: "Verse again",
				accuracy: "needs-review",
				cols: HOUSE_CYCLE.map((name) => shape(12, HOUSE_BLOCK[name]))
			},
			{
				name: "Outro",
				accuracy: "needs-review",
				cols: HOUSE_OUTRO.map((name) => shape(12, HOUSE_BLOCK[name]))
			}
		]
	}]
};
var p5 = (fret) => `0:${fret}+1:${fret + 2}`;
var sunA = fitBar([
	p5(10),
	p5(8),
	p5(10),
	p5(5),
	p5(4),
	p5(3)
]);
var sunB = fitBar([
	p5(10),
	p5(1),
	p5(10)
]);
var sunRiff = [...sunA, ...sunB];
var sunChorus = [
	...holdBars(p5(5), 1),
	...fitBar([p5(8), p5(3)]),
	...holdBars(p5(5), 1),
	...fitBar([p5(8), p5(3)]),
	...holdBars(p5(5), 1),
	...fitBar([p5(8), p5(3)]),
	...holdBars(p5(5), 1),
	...holdBars(p5(5), 1)
];
var fallD = "2:0+3:2+4:3+5:2";
var fallG = "0:3+1:2+2:0+3:0+4:0+5:3";
var fallAsus = "1:0+2:2+3:2+4:3+5:0";
var fallA = "1:0+2:2+3:2+4:2+5:0";
var fallVerse = [...fitBar([fallD, fallG]), ...fitBar([
	fallG,
	fallD,
	fallAsus
])];
var fallChorus = [...fitBar([fallD, fallG]), ...fitBar([
	fallG,
	fallD,
	fallA
])];
var bibRiff = [...fitBar([
	p5(0),
	p5(10),
	p5(5)
]), ...fitBar([p5(5), p5(0)])];
var bibBA = fitBar([p5(7), "0:5+1:2"]);
var bibChorus = [
	...fitBar([p5(5), p5(0)]),
	...bibBA,
	...fitBar([p5(5), p5(0)]),
	...bibBA,
	...fitBar([p5(3), p5(10)]),
	...fitBar([p5(5), p5(3)]),
	...fitBar([p5(3), p5(10)]),
	...fitBar([p5(5), p5(3)]),
	...fitBar([p5(5), p5(0)]),
	...bibBA,
	...fitBar([p5(5), p5(0)]),
	...holdBars(p5(0), 1)
];
var horseEm = "0:0+1:2+2:2+3:0";
var horseD = "0:2+1:0+2:0+3:2+4:3";
var horsePair = [...holdBars(horseEm, 1), ...holdBars(horseD, 1)];
function songFrom(cell, cellBars, form) {
	return form.map(([name, bars]) => section(name, times(cell, bars / cellBars), "needs-review"));
}
var STRUCTURE = [
	makeSong({
		id: "sunshine-of-your-love",
		slug: "sunshine-of-your-love",
		title: "Sunshine of Your Love",
		artist: "Cream",
		genre: "Rock",
		difficulty: 2,
		techniques: [],
		accuracy: "needs-review",
		accuracyNote: "D, 116 BPM. The riff is D5 C5 D5 A5 Ab5 G5, then D5 F5 D5. Chorus is A then C and G.",
		coverage: "Intro, two verses, choruses, and a solo over the verse form.",
		attribution: "Original fret² transcription of the recording.",
		ownership: "Transcription written for fret²",
		bpm: 116,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "D mixolydian",
		timeSig: [4, 4],
		tracks: [guitar({
			id: "riff",
			name: "Rhythm Guitar",
			tone: "distorted",
			accuracy: "needs-review",
			sections: [
				section("Intro", times(sunRiff, 2), "needs-review"),
				section("Verse 1", times(sunRiff, 8), "needs-review"),
				section("Chorus 1", sunChorus, "needs-review"),
				section("Riff interlude", times(sunRiff, 2), "needs-review"),
				section("Verse 2", times(sunRiff, 8), "needs-review"),
				section("Chorus 2", sunChorus, "needs-review"),
				section("Solo", times(sunRiff, 8), "needs-review"),
				section("Final chorus", [...sunChorus, ...holdBars(p5(5), 2)], "needs-review")
			]
		}), guitar({
			id: "lead",
			name: "Lead Guitar",
			tone: "distorted",
			accuracy: "needs-review",
			sections: [
				section("Intro", times(holdBars(p5(10), 1), 4), "needs-review"),
				section("Verse 1", times(holdBars(p5(10), 1), 16), "needs-review"),
				section("Chorus 1", sunChorus, "needs-review"),
				section("Riff interlude", times(holdBars(p5(10), 1), 4), "needs-review"),
				section("Verse 2", times(holdBars(p5(10), 1), 16), "needs-review"),
				section("Chorus 2", sunChorus, "needs-review"),
				section("Solo", times(sunRiff, 8), "needs-review"),
				section("Final chorus", [...sunChorus, ...holdBars(p5(5), 2)], "needs-review")
			]
		})]
	}),
	makeSong({
		id: "free-fallin",
		slug: "free-fallin",
		title: "Free Fallin'",
		artist: "Tom Petty",
		genre: "Rock",
		difficulty: 1,
		techniques: [],
		accuracy: "needs-review",
		accuracyNote: "Capo 3, D shapes, 84 BPM, sounding in F. Verses alternate D G with G D Asus4. Choruses use A instead of Asus4.",
		coverage: "Intro, verses, choruses, bridge, and outro.",
		attribution: "Original fret² transcription of the recording.",
		ownership: "Transcription written for fret²",
		bpm: 84,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 3,
		key: "F major",
		timeSig: [4, 4],
		tracks: [guitar({
			id: "acoustic",
			name: "Acoustic",
			tone: "acoustic",
			capo: 3,
			accuracy: "needs-review",
			sections: [
				section("Intro", times(fallVerse, 2), "needs-review"),
				section("Verse 1", times(fallVerse, 4), "needs-review"),
				section("Interlude", fallVerse, "needs-review"),
				section("Verse 2", times(fallVerse, 4), "needs-review"),
				section("Chorus 1", times(fallChorus, 4), "needs-review"),
				section("Verse 3", times(fallVerse, 4), "needs-review"),
				section("Chorus 2", times(fallChorus, 4), "needs-review"),
				section("Bridge", times(fallVerse, 4), "needs-review"),
				section("Verse 4", times(fallVerse, 4), "needs-review"),
				section("Chorus 3", times(fallChorus, 4), "needs-review"),
				section("Outro", times(fallChorus, 10), "needs-review")
			]
		})]
	}),
	makeSong({
		id: "back-in-black",
		slug: "back-in-black",
		title: "Back in Black",
		artist: "AC/DC",
		genre: "Rock",
		difficulty: 2,
		techniques: [],
		accuracy: "needs-review",
		accuracyNote: "E, 93 BPM. The riff is E5 D5 A5, then A5 back to E. The chorus moves A E, B, then G D and A G.",
		coverage: "Intro, two verses, three choruses, solo, and outro.",
		attribution: "Original fret² transcription of the recording.",
		ownership: "Transcription written for fret²",
		bpm: 93,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "E mixolydian",
		timeSig: [4, 4],
		tracks: [guitar({
			id: "rhythm",
			name: "Rhythm Guitar",
			tone: "distorted",
			accuracy: "needs-review",
			sections: [
				section("Intro", times(bibRiff, 4), "needs-review"),
				section("Verse 1", times(bibRiff, 8), "needs-review"),
				section("Chorus 1", bibChorus, "needs-review"),
				section("Verse 2", times(bibRiff, 8), "needs-review"),
				section("Chorus 2", bibChorus, "needs-review"),
				section("Solo", times(bibRiff, 8), "needs-review"),
				section("Chorus 3", bibChorus, "needs-review"),
				section("Outro", times(bibRiff, 6), "needs-review")
			]
		}), guitar({
			id: "lead",
			name: "Lead Guitar",
			tone: "distorted",
			accuracy: "needs-review",
			sections: [
				section("Intro", times(holdBars(p5(0), 2), 4), "needs-review"),
				section("Verse 1", times(holdBars(p5(0), 2), 8), "needs-review"),
				section("Chorus 1", bibChorus, "needs-review"),
				section("Verse 2", times(holdBars(p5(0), 2), 8), "needs-review"),
				section("Chorus 2", bibChorus, "needs-review"),
				section("Solo", times(bibRiff, 8), "needs-review"),
				section("Chorus 3", bibChorus, "needs-review"),
				section("Outro", times(bibRiff, 6), "needs-review")
			]
		})]
	}),
	makeSong({
		id: "horse-with-no-name",
		slug: "horse-with-no-name",
		title: "A Horse with No Name",
		artist: "America",
		genre: "Folk",
		difficulty: 1,
		techniques: [],
		accuracy: "needs-review",
		accuracyNote: "Two chords, Em and D6/9 with F# in the bass, 126 BPM. The whole song is that loop.",
		coverage: "Intro, three verses, choruses, interludes, and outro.",
		attribution: "Original fret² transcription of the recording.",
		ownership: "Transcription written for fret²",
		bpm: 126,
		tuning: [
			"E2",
			"A2",
			"D3",
			"G3",
			"B3",
			"E4"
		],
		capo: 0,
		key: "E dorian",
		timeSig: [4, 4],
		tracks: [guitar({
			id: "acoustic",
			name: "Acoustic",
			tone: "acoustic",
			accuracy: "needs-review",
			sections: songFrom(horsePair, 2, [
				["Intro", 4],
				["Verse 1", 16],
				["Chorus 1", 8],
				["Interlude 1", 8],
				["Verse 2", 12],
				["Chorus 2", 8],
				["Interlude 2", 8],
				["Instrumental", 16],
				["Verse 3", 16],
				["Chorus 3", 8],
				["Outro", 24]
			])
		})]
	})
];
var rec = RECORDINGS;
var sna = grid("1:7*6 1:7*2 1:10*3 1:7*3 1:5*2 1:3*8 1:2*8");
var snaVar = grid("1:7*6 1:7*2 1:10*3 1:7*3 1:5*2 1:3*4 1:2*4 1:3*4 1:2*4");
var snaChords = grid("1:7+2:9*6 1:7+2:9*2 1:10+2:12*3 1:7+2:9*3 1:5+2:7*2 1:3+2:5*8 1:2+2:4*8");
var snaChordVar = grid("1:7+2:9*6 1:7+2:9*2 1:10+2:12*3 1:7+2:9*3 1:5+2:7*2 1:3+2:5*4 1:2+2:4*4 1:3+2:5*4 1:2+2:4*4");
var snaPre = [
	...holdBars("0:3+1:5", 1),
	...holdBars("0:5+1:7", 1),
	...holdBars("0:3+1:5", 1),
	...holdBars("0:5+1:7", 1)
];
var snaChorus = [
	...sna,
	...sna,
	...snaVar,
	...snaVar
];
var snaChordChorus = [
	...snaChords,
	...snaChords,
	...snaChordVar,
	...snaChordVar
];
var snaSlide = [
	...eighths("3:7 3:5 3:4 3:2 2:4 2:2 2:0 1:2"),
	...eighths("1:3 1:2 1:0 0:3 0:2 0:0 1:2 1:0"),
	...eighths("3:4sd 3:2 2:4 2:2 2:0 1:3 1:2 1:0"),
	...holdBars("1:2+2:4", 1)
];
var smoke = eighths("2:0+3:0 2:3+3:3 2:5+3:5 . 2:0+3:0 2:3+3:3 2:6+3:6 2:5+3:5 2:0+3:0 2:3+3:3 2:5+3:5 . 2:3+3:3 2:0+3:0 . .");
var smokeG = "0:3+1:5+2:5";
var smokeF = "0:1+1:3+2:3";
var smokeVerse = [...holdBars(smokeG, 1), ...grid(`${smokeG}*10 ${smokeF}*4 ${smokeG}*2`)];
var smokeC = "1:3+2:5+3:5";
var smokeAb = "0:4+1:6+2:6";
var smokeChorus = [
	...holdBars(smokeC, 1),
	...holdBars(smokeAb, 1),
	...holdBars(smokeG, 1),
	...holdBars(smokeG, 1),
	...holdBars(smokeC, 1),
	...holdBars(smokeAb, 1)
];
var smokeLead = eighths("3:0 3:3 3:5 3:7 3:5 3:3 3:0 3:3 4:3 4:1 3:0 3:3 3:5 3:3 3:0 .");
var caa = [...eighths("0:0 0:0 0:1 0:2 1:0 0:2 1:0 0:2"), ...eighths("0:2 0:1 0:0 1:2 0:0 0:0 1:2 0:0")];
var caaFs = "0:2+1:4+2:4+4:0+5:0";
var caaAsus = "1:0+2:2+3:2+4:0+5:0";
var caaChorus = [...holdBars(caaFs, 1), ...holdBars(caaAsus, 1)];
var caaBridge = [...holdBars("1:2+2:4+3:4", 1), ...holdBars("1:5+2:7+3:7", 1)];
var caaSolo = [...eighths("3:4 3:2 3:0 2:4 3:0 3:2 3:4 3:6"), ...eighths("3:4 3:2 2:4 2:2 1:4 1:2 1:0 0:2")];
var sandBar1 = grid("0:0+1:7pm 0:0+1:7pm . . 0:6pm 0:6pm 0:5pm 0:5pm 0:0+1:7pm 0:0+1:7pm . . . . . .");
var sandBar2 = grid("0:0pm 0:0pm 0:3pm 0:2pm 0:0pm . . . 0:0pm 0:0pm . . 0:6pm 0:6pm 0:5pm 0:5pm");
var sand = [...sandBar1, ...sandBar2];
var sandMove = fitBar([
	"0:2+1:4",
	"1:3+2:5",
	"1:2+2:4"
]);
var sandChorus = [
	...sandMove,
	...sandMove,
	...sandMove,
	...holdBars("0:0+1:2", 1),
	...sandMove,
	...sandMove,
	...holdBars("0:3+1:5", 1),
	...holdBars("0:2+1:4", 1)
];
var sandClean = times([...grid("0:0*4 1:7*4 2:5*4 0:6*4"), ...grid("0:5*4 1:7*4 0:0*8")], 4);
var sandVerseCell = eighths("0:0+1:2 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:0pm 0:1+1:3");
var sandTurn = eighths("0:3+1:5 0:3+1:5 0:3+1:5 0:3+1:5 0:2+1:4 0:2+1:4 0:2+1:4 0:2+1:4");
var sandVerseLine = [
	...sandVerseCell,
	...sandVerseCell,
	...sandBar1,
	...sandTurn
];
var sandPre = [
	...holdBars("0:2+1:4", 1),
	...holdBars("0:7+1:9", 1),
	...holdBars("0:2+1:4", 1),
	...holdBars("0:7+1:9", 1)
];
var sandSolo = [...eighths("5:7 5:10 5:8 5:7 4:8 4:7 4:5 5:7"), ...eighths("5:10 5:8 5:7 5:5 4:7 4:5 4:3 5:3")];
var sweetCell = (fret, stringIndex) => grid(`${stringIndex}:${fret} 4:15 3:14 3:12 5:15 3:14 5:14 3:14`);
var sweetCycle = [
	...times(sweetCell(12, 2), 4),
	...times(sweetCell(14, 2), 4),
	...times(sweetCell(12, 3), 4),
	...times(sweetCell(12, 2), 4)
];
var sweetIntroEnd = grid("5:15 5:14 5:12 5:10 4:12 4:10 3:12 3:9 5:12*8");
var sweetIntro = [
	...sweetCycle,
	...sweetCycle,
	...sweetIntroEnd
];
var sweetD = "2:0+3:2+4:3+5:2";
var sweetC = "1:3+2:2+3:0+4:1+5:0";
var sweetG = "0:3+1:2+2:0+3:0+4:0+5:3";
var sweetA = "1:0+2:2+3:2+4:2+5:0";
var sweetEm = "0:0+1:2+2:2";
var sweetB7 = "1:2+2:1+3:2+4:0+5:2";
var sweetAm = "1:0+2:2+3:2+4:1+5:0";
var sweetPair = (shape) => holdBars(shape, 2);
var sweetVerseCycle = [
	...sweetPair(sweetD),
	...sweetPair(sweetC),
	...sweetPair(sweetG),
	...sweetPair(sweetD)
];
var sweetChorusClose = [
	...times([
		...holdBars(sweetA, 1),
		...holdBars(sweetC, 1),
		...sweetPair(sweetD)
	], 3),
	...holdBars(sweetA, 1),
	...holdBars(sweetC, 1),
	...holdBars(sweetD, 1),
	...grid(`${sweetD}*12 0:11+1:13*4`)
];
var sweetSoloPart1 = [
	...holdBars(sweetEm, 1),
	...holdBars(sweetC, 1),
	...holdBars(sweetB7, 1),
	...holdBars(sweetAm, 1)
];
var sweetSoloPart2 = [
	...holdBars(sweetEm, 1),
	...holdBars(sweetG, 1),
	...holdBars(sweetA, 1),
	...holdBars(sweetC, 1),
	...holdBars(sweetD, 1)
];
var sweetOutroRhythm = [
	...holdBars(sweetEm, 1),
	...holdBars(sweetG, 1),
	...holdBars(sweetAm, 1),
	...fitBar([sweetC, sweetD])
];
var sweetLeadVerse = [
	...grid(".*48"),
	...grid(`${sweetD}*8`),
	...grid(".*56"),
	...grid(`${sweetC}*8`),
	...grid(".*8")
];
var sweetLeadChorus = [
	...holdBars(sweetA, 1),
	...holdBars(sweetC, 1),
	...holdBars(sweetD, 2)
];
var sweetLeadOutro = [...eighths("5:12 5:10 5:8 5:7 4:8 4:7 4:5 3:7"), ...eighths("5:7 5:8 5:10 5:12 5:10 5:8 5:7 4:8")];
var wallHit = "x.x..x.x.x..x.x.";
var wallHalfHit = "x.x.x.x.";
function wall(shape, pattern = wallHit) {
	const strum = grid(shape)[0];
	const cols = [];
	for (const mark of pattern) {
		const notes = mark === "x" ? strum.n.map((note) => ({ ...note })) : [];
		const prev = cols[cols.length - 1];
		const same = prev && prev.n.length === notes.length && prev.n.every((note, i) => note.s === notes[i]?.s && note.f === notes[i]?.f);
		if (prev && same) prev.d += 1;
		else cols.push({
			d: 1,
			n: notes
		});
	}
	return cols;
}
var wallHalf = (shape) => wall(shape, wallHalfHit);
var wallEm = "0:0+1:2+2:2+3:0+4:3+5:3";
var wallG = "0:3+1:2+2:0+3:0+4:3+5:3";
var wallD = "2:0+3:2+4:3+5:3";
var wallA = "1:0+2:2+3:0+4:3+5:3";
var wallC = "1:3+2:2+3:0+4:3+5:3";
var wallVerse = [
	...wallHalf(wallEm),
	...wallHalf(wallG),
	...wallHalf(wallD),
	...wallHalf(wallA)
];
var wallChorus = [
	...wallHalf(wallC),
	...wallHalf(wallEm),
	...wallHalf(wallG),
	...wallHalf(wallEm)
];
var wallPre = [
	...wallHalf(wallC),
	...wallHalf(wallD),
	...wall(wallEm)
];
var wallGF = "0:2+1:2+2:0+3:0+4:3+5:3";
var wallWalk = [
	...wallHalf(wallC),
	...wallHalf(wallD),
	...wallHalf(wallG),
	...wallHalf(wallGF),
	...wall(wallEm)
];
var wallChorusStop = [
	...times(wallChorus, 3),
	...wallHalf(wallC),
	...wallHalf(wallEm),
	...wallHalf(wallG),
	...grid(`${wallEm}*8`)
];
var ironBar1 = grid("0:7+1:9*8 0:10+1:12*2 0:10+1:12*2 0:12+1:14*2 0:12+1:14*2");
var ironBar2 = eighths("0:15+1:17 0:14+1:16 0:15+1:17 0:14+1:16 0:15+1:17 0:10+1:12 0:10+1:12 0:12+1:14");
var iron = [...ironBar1, ...ironBar2];
var ironVerse = eighths("0:7 0:7 1:5 1:7 1:5 0:7 0:5 0:7");
var ironIntro = [...grid(".*32"), ...holdBars("0:0+2:2", 6)];
var ironInterlude = eighths("0:7 0:7 0:7 0:7 0:5 0:3 0:5 0:7");
var ironChorus = [
	...holdBars("0:0+1:2", 1),
	...holdBars("0:5+1:7", 1),
	...grid("0:7+1:9*8 0:7+1:9*8"),
	...eighths("0:7 0:8 0:9 0:10 0:11 0:12 1:10 1:12")
];
var ironTurn = [...eighths("2:11 2:9 1:11 1:10 1:9 1:7 0:7 0:7"), ...holdBars("0:7+1:9", 1)];
var ironSoloBack = [
	...holdBars("0:9+1:11", 1),
	...holdBars("0:11+1:13", 1),
	...holdBars("1:2+2:4", 1),
	...holdBars("0:9+1:11", 1)
];
function stairBar(shape) {
	return eighths(`${shape} 3:0 ${shape} 4:0 ${shape} 5:0 ${shape} 4:0`);
}
var stairIntro = [
	...stairBar("0:0+1:2+2:2"),
	...stairBar("1:3+2:2+3:0+4:1"),
	...holdBars("2:3+3:2+4:1+5:1", 1),
	...stairBar("1:2+2:0+3:0+4:0"),
	...stairBar("0:0+1:2+2:2"),
	...stairBar("1:3+2:2+3:0"),
	...holdBars("2:3+3:2+4:1", 1),
	...eighths("1:2 2:0 1:0 0:0 1:2+2:2 2:2 1:2 0:0"),
	...stairBar("0:0+1:2+2:2"),
	...stairBar("0:4+1:2+2:2"),
	...stairBar("1:3+2:2+3:0"),
	...stairBar("2:0+3:2+4:3"),
	...holdBars("2:3+3:2+4:1+5:1", 1),
	...stairBar("0:3+1:2+2:0+3:0"),
	...stairBar("1:0+2:2+3:2"),
	...holdBars("0:0+1:2+2:2", 1)
];
var stairVerse = [
	...stairBar("0:0+1:2+2:2"),
	...stairBar("1:3+2:2+3:0"),
	...stairBar("2:0+3:2+4:3"),
	...holdBars("2:3+3:2+4:1", 1),
	...holdBars("1:3+2:2+3:0+4:1", 1),
	...holdBars("2:0+3:2+4:3", 1),
	...holdBars("2:3+3:2+4:1", 1),
	...holdBars("0:0+1:2+2:2", 1),
	...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
	...fitBar(["2:3+3:2+4:1", "0:0+1:2+2:2"]),
	...fitBar(["1:3+2:2+3:0", "0:3+1:2+2:0"]),
	...holdBars("2:0+3:2+4:3", 1),
	...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
	...fitBar(["2:3+3:2+4:1", "0:0+1:2+2:2"]),
	...fitBar(["1:3+2:2+3:0", "2:0+3:2+4:3"]),
	...holdBars("2:3+3:2+4:1", 1)
];
var stairMiddle = [
	...holdBars("0:0+1:2+2:2", 1),
	...holdBars("1:3+2:2+3:0", 1),
	...holdBars("2:0+3:2+4:3", 1),
	...holdBars("2:3+3:2+4:1", 1),
	...holdBars("0:3+1:2+2:0", 1),
	...holdBars("1:0+2:2+3:2", 1),
	...holdBars("0:0+1:2+2:2", 1),
	...holdBars("0:0+1:2+2:2", 1)
];
var stairFanfare = [
	...holdBars("1:3+2:2+3:0", 1),
	...holdBars("0:3+1:2+2:0", 1),
	...holdBars("1:0+2:2+3:2", 1),
	...holdBars("2:0+3:2+4:3", 1)
];
var stairSolo = [
	...eighths("3:7 5:5 4:8 4:5 3:7 3:5 2:7 1:8"),
	...eighths("3:9 3:7 3:5 2:7 2:5 1:8 1:7 1:5"),
	...eighths("5:8 5:7 5:5 4:8 4:7 4:5 3:7 3:5"),
	...eighths("2:7 2:9 2:10 2:12 1:10 1:12 1:13 1:8")
];
var stairOutro = [
	...holdBars("0:0+1:2+2:2", 1),
	...holdBars("0:3+1:2+2:0", 1),
	...holdBars("1:3+2:2+3:0", 1),
	...holdBars("0:0+1:2+2:2", 1),
	...holdBars("0:3+1:5", 1),
	...holdBars("0:3+1:5", 1),
	...holdBars("1:3+2:5", 1),
	...holdBars("0:0+1:2+2:2", 1)
];
var nem = eighths("0:0 3:0 4:0 5:0 4:0 3:0");
function nemPick(shape) {
	const notes = grid(shape)[0].n;
	const bass = notes[0];
	const mid = notes[1] ?? bass;
	const high = notes[notes.length - 1] ?? bass;
	return [
		bass,
		mid,
		high,
		mid,
		high,
		mid
	].map((note) => ({
		d: 2,
		n: [{ ...note }]
	}));
}
var nemEm = "0:0+1:2+2:2+3:0";
var nemD = "2:0+3:2+4:3+5:2";
var nemC = "1:3+2:2+3:0+4:1+5:0";
var nemA = "1:0+2:2+3:2+4:2+5:0";
var nemG = "0:3+1:2+2:0+3:0+4:0+5:3";
var nemB7 = "1:2+2:1+3:2+4:0+5:2";
var nemIntro = [
	...times(nem, 4),
	...eighths("5:7 5:8 5:7 5:5 5:3 5:0"),
	...eighths("5:7 5:8 5:10 5:8 5:7 5:5"),
	...grid("5:12*2 4:12*2 3:12*2 5:12*2 4:12*2 3:12*2"),
	...grid("5:12*2 4:12*2 5:12*2 3:12*2 4:12*2 5:12*2"),
	...nemPick(nemEm),
	...nemPick(nemD),
	...nemPick(nemC),
	...nemPick(nemG),
	...nemPick(nemB7),
	...nemPick(nemEm),
	...eighths("0:0 3:0 4:0")
];
var nemVerse = [
	...nemPick(nemEm),
	...nemPick(nemD),
	...nemPick(nemC),
	...nemPick(nemEm),
	...nemPick(nemD),
	...nemPick(nemC),
	...nemPick(nemEm),
	...nemPick(nemD),
	...nemPick(nemC),
	...nemPick(nemEm),
	...nemPick(nemD),
	...eighths("2:0 3:2 4:3 1:3 2:2 3:0"),
	...nemPick(nemC),
	...nemPick(nemEm),
	...eighths("0:3 1:2 2:0 1:2 2:1 3:2"),
	...nemPick(nemEm)
];
var nemChorus = [
	...nemPick(nemC),
	...nemPick(nemA),
	...nemPick(nemD),
	...nemPick(nemEm)
];
var nemOutro = [
	...times(nem, 4),
	...eighths("5:7 5:5 5:3 5:2 5:0 4:0"),
	...nemPick(nemEm),
	...holdBars(nemEm, 1, 12)
];
var wish = eighths("3:2su 3:4 4:3 3:4 2:0 2:0 1:0 1:2");
var wishPhrase = eighths("3:4 3:2 3:0 2:2 2:0 1:2 1:0 2:2");
var wishHold = (shape) => holdBars(shape, 1);
var wishEm7 = "0:0+1:2+2:0+3:0+4:0";
var wishG = "0:3+1:2+2:0+3:0+4:0+5:3";
var wishA7 = "1:0+2:2+3:0+4:3+5:0";
var wishIntroChords = [
	...wishHold(wishEm7),
	...wishHold(wishG),
	...wishHold(wishEm7),
	...wishHold(wishG),
	...wishHold(wishEm7),
	...wishHold(wishA7),
	...wishHold(wishEm7),
	...wishHold(wishA7)
];
var wishChords = [
	...wishHold("1:3+2:2+3:0+4:1+5:0"),
	...wishHold("2:0+3:2+4:3+5:2"),
	...wishHold("1:0+2:2+3:2+4:1+5:0"),
	...wishHold("0:3+1:2+2:0+3:0+4:0+5:3"),
	...wishHold("2:0+3:2+4:3+5:2"),
	...wishHold("1:3+2:2+3:0+4:1+5:0"),
	...wishHold("1:0+2:2+3:2+4:1+5:0"),
	...wishHold("0:3+1:2+2:0+3:0+4:0+5:3")
];
var wishLeadIntro = [...times(wish, 4), ...times(wishPhrase, 4)];
var wishOutroLead = [...times(wishPhrase, 4), ...times(wish, 4)];
function hotelArp(shape) {
	const notes = grid(shape)[0].n;
	return [
		0,
		2,
		3,
		4,
		5,
		4,
		3,
		2
	].map((index) => notes[Math.min(index, notes.length - 1)]).map((note) => ({
		d: 2,
		n: [{
			s: note.s,
			f: note.f
		}]
	}));
}
var hotelEm = "0:0+1:2+2:2+3:0+4:0+5:0";
var hotelB7 = "1:2+2:1+3:2+4:0+5:2";
var hotelD = "2:0+3:2+4:3+5:2";
var hotelA = "1:0+2:2+3:2+4:2+5:0";
var hotelC = "1:3+2:2+3:0+4:1+5:0";
var hotelG = "0:3+1:2+2:0+3:0+4:0+5:3";
var hotelAm = "1:0+2:2+3:2+4:1+5:0";
var hotelCycle = [
	hotelEm,
	hotelB7,
	hotelD,
	hotelA,
	hotelC,
	hotelG,
	hotelAm,
	hotelB7
].flatMap(hotelArp);
var hotelChorus = [
	hotelC,
	hotelG,
	hotelB7,
	hotelEm,
	hotelC,
	hotelG,
	hotelAm,
	hotelB7
].flatMap(hotelArp);
var hotelLeadFill = eighths("4:5 4:3 3:4 3:2 4:3 4:5 5:3 5:5");
var hotelChorusFill = eighths("3:5 4:5 3:4 4:3 3:5 4:7 5:5 5:3");
var hotelFelder = eighths("5:7 4:8 5:7 4:5 3:7 3:5 2:7 2:5");
var hotelWalsh = eighths("5:12 5:10 5:8 5:7 4:8 4:7 4:5 5:7");
var hotelHarmony = eighths("5:7 5:8 5:10 5:12 4:10 4:8 4:7 5:7");
function birdBar(spec) {
	return eighths(spec);
}
var bird = eighths("0:3+4:0 3:0 1:0+4:1 3:0 1:2+4:3 3:0 1:10+4:12 3:0");
var birdVerse = [
	...bird,
	...bird,
	...birdBar("1:3+5:0 3:0 1:3+5:0 3:0 1:3+4:0 3:0"),
	...birdBar("1:4+5:1 3:0 1:4+4:1 3:0"),
	...birdBar("2:0+5:2 3:0 2:0+5:2 3:0 2:0+4:2 3:0 2:0+5:2 3:0"),
	...birdBar("2:1+5:3 3:0 2:1+4:3 3:0 2:1+5:3 3:0 2:1+4:3 3:0"),
	...birdBar("2:2+5:3 3:0 2:2+4:3 3:0 2:2+5:3 3:0"),
	...birdBar("2:2+4:0 3:0 2:2+5:3 3:0"),
	...birdBar("2:1+5:2 3:0 2:1+4:2 3:0 2:1+5:2 3:0 2:1+4:2 3:0"),
	...birdBar("2:0+5:0 3:0 2:0+4:0 3:0 2:0+5:0 3:0 2:0+4:0 3:0"),
	...birdBar("1:3+5:0 3:0 1:3+4:0 3:0 1:2+5:0 3:0"),
	...birdBar("1:3+4:1 3:0 1:3+5:0 3:0 1:3+4:1 3:0 1:3+5:0 3:0"),
	...birdBar("1:2+4:3 3:0 1:0+4:1 3:0 1:2+5:0 3:0 1:3+5:2 3:0"),
	...bird,
	...bird
];
var birdBridge = [
	...birdBar("1:8+4:10 3:0 1:8+5:8 3:0 1:8+4:10 3:0 1:8+5:8 3:0"),
	...birdBar("1:7+4:8 3:0 1:7+5:7 3:0 1:7+4:8 3:0 1:7+5:7 3:0"),
	...birdBar("1:5+4:6 3:0 1:5+5:5 3:0 1:5+4:6 3:0 1:5+5:5 3:0"),
	...birdBar("1:3+4:5 3:0 1:3+5:3 3:0 1:3+4:5 3:0 1:3+5:3 3:0"),
	...birdBar("1:1+4:3 3:0 1:1+5:1 3:0 1:1+4:3 3:0 1:1+5:1 3:0"),
	...birdBar("1:3+4:5 3:0 1:3+5:3 3:0 1:3+4:5 3:0 1:3+5:3 3:0"),
	...birdBar("1:1+4:3 3:0 1:1+5:1 3:0 1:1+4:3 3:0 1:1+5:1 3:0"),
	...birdBar("1:0+4:2 3:0 1:0+5:0 3:0 1:0+4:2 3:0 1:0+5:0 3:0"),
	...birdBar("2:0+4:1 3:0 2:0+5:2 3:0 2:0+4:1 3:0 2:0+5:2 3:0"),
	...holdBars("0:3+1:2+2:0+3:0+4:0", 1)
];
var birdOutro = [
	...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:0+4:2 3:0 2:0+4:1 3:0"),
	...holdBars("0:3+1:2+2:0+3:0", 1),
	...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:0+4:2 3:0 2:0+4:1 3:0"),
	...holdBars("0:3+1:2+2:0+3:0+4:0", 1)
];
var birdIntro = [
	...bird,
	...bird,
	...birdBar("1:3+4:5 3:0 1:2+4:3 3:0 1:3+5:3 3:0 0:3+4:0 3:0")
];
var birdInterlude = [...bird, ...birdBar("1:2+4:3 3:0 1:0+4:1 3:0 0:3+4:0 3:0 0:3+5:3 3:0")];
function song(slug, extra) {
	const meta = rec[slug];
	if (!meta) throw new Error(slug);
	return makeSong({
		...extra,
		bpm: meta.bpm,
		tuning: meta.tuning,
		capo: meta.capo,
		key: meta.key,
		timeSig: meta.timeSig
	});
}
/** Approved scout packages replace the matching songs.ts chart before anything plays. */
var CHECKED = applyApprovedCharts([
	...[
		song("seven-nation-army", {
			id: "seven-nation-army",
			slug: "seven-nation-army",
			title: "Seven Nation Army",
			artist: "The White Stripes",
			genre: "Rock",
			difficulty: 1,
			techniques: ["su"],
			featured: true,
			accuracy: "needs-review",
			accuracyNote: "Riff is on the A string, frets 7-7-10-7-5-3-2, so it sounds E E G E D C B. The record is still open-A slide an octave down. Chorus bars 3-4 and 7-8 use the D-C-B variation. Every section stays needs-review.",
			coverage: "Intro, verse, pre-chorus, chorus, slide break, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "riff",
				name: "Main riff",
				tone: "distorted",
				accuracy: "needs-review",
				accuracyNote: "Written in standard tuning. The record is open A.",
				sections: [
					section("Intro", times(sna, 4), "needs-review"),
					section("Verse", times(sna, 8), "needs-review"),
					section("Pre-chorus", snaPre, "needs-review"),
					section("Chorus", times(snaChorus, 2), "needs-review"),
					section("Slide break", snaSlide, "needs-review"),
					section("Outro", [...times(snaChorus, 2), ...holdBars("0:0+1:2", 1)], "needs-review")
				]
			}), guitar({
				id: "chords",
				name: "Power chords",
				tone: "distorted",
				accuracy: "needs-review",
				accuracyNote: "Rests through the intro and verse, then the power chords.",
				sections: [
					section("Intro", restBars(8), "needs-review"),
					section("Verse", restBars(16), "needs-review"),
					section("Pre-chorus", snaPre, "needs-review"),
					section("Chorus", times(snaChordChorus, 2), "needs-review"),
					section("Slide break", snaSlide, "needs-review"),
					section("Outro", [...times(snaChordChorus, 2), ...holdBars("0:0+1:2", 1)], "needs-review")
				]
			})]
		}),
		song("everlong", {
			id: "everlong",
			slug: "everlong",
			title: "Everlong",
			artist: "Foo Fighters",
			genre: "Rock",
			difficulty: 3,
			techniques: [],
			featured: true,
			accuracy: "needs-review",
			accuracyNote: everlongAccuracyNote,
			coverage: everlongCoverage,
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: everlongTracks
		}),
		song("smoke-on-the-water", {
			id: "smoke-on-the-water",
			slug: "smoke-on-the-water",
			title: "Smoke on the Water",
			artist: "Deep Purple",
			genre: "Classic Rock",
			difficulty: 1,
			techniques: [],
			featured: true,
			accuracy: "partly-verified",
			accuracyNote: "The riff is eighth notes on the D and G strings: G5, Bb5, C5, then the Db5 pass. 114 BPM. Verse holds G5 and dips to F5 once.",
			coverage: "Intro, verse, chorus, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "riff",
				name: "Rhythm Guitar",
				tone: "distorted",
				sections: [
					section("Intro", times(smoke, 4), "needs-review"),
					section("Verse", times(smokeVerse, 4), "needs-review"),
					section("Chorus", smokeChorus, "needs-review"),
					section("Solo", times(smoke, 8), "needs-review"),
					section("Outro", times(smoke, 4), "needs-review")
				]
			}), guitar({
				id: "lead",
				name: "Lead Guitar",
				tone: "distorted",
				sections: [
					section("Intro", times(smoke, 4), "needs-review"),
					section("Verse", times(smokeVerse, 4), "needs-review"),
					section("Chorus", smokeChorus, "needs-review"),
					section("Solo", times(smokeLead, 8), "needs-review"),
					section("Outro", times(smoke, 4), "needs-review")
				]
			})]
		}),
		song("come-as-you-are", {
			id: "come-as-you-are",
			slug: "come-as-you-are",
			title: "Come As You Are",
			artist: "Nirvana",
			genre: "Grunge",
			difficulty: 2,
			techniques: [],
			featured: true,
			accuracy: "partly-verified",
			accuracyNote: "Half step down, 120 BPM. Studio notes also mention a whole step down; this chart stays a half step. The riff is two bars and alternates the low E and A strings. Chorus is F#5 and Asus2. Bridge is B5 and D5.",
			coverage: "Intro, verse, chorus, solo, bridge, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "riff",
				name: "Rhythm Guitar",
				tone: "clean",
				tuning: HALF,
				sections: [
					section("Intro", times(caa, 4), "needs-review"),
					section("Verse", times(caa, 4), "needs-review"),
					section("Chorus", times(caaChorus, 4), "needs-review"),
					section("Solo", times(caa, 4), "needs-review"),
					section("Bridge", times(caaBridge, 4), "needs-review"),
					section("Outro", [...times(caa, 3), ...holdBars(caaAsus, 2)], "needs-review")
				]
			}), guitar({
				id: "high",
				name: "Second Guitar",
				tone: "clean",
				tuning: HALF,
				sections: [
					section("Intro", restBars(8), "needs-review"),
					section("Verse", restBars(8), "needs-review"),
					section("Chorus", times(caaChorus, 4), "needs-review"),
					section("Solo", times(caaSolo, 4), "needs-review"),
					section("Bridge", times(caaBridge, 4), "needs-review"),
					section("Outro", restBars(8), "needs-review")
				]
			})]
		}),
		song("enter-sandman", {
			id: "enter-sandman",
			slug: "enter-sandman",
			title: "Enter Sandman",
			artist: "Metallica",
			genre: "Metal",
			difficulty: 2,
			techniques: ["pm"],
			featured: true,
			accuracy: "partly-verified",
			accuracyNote: "123 BPM. Clean intro is a single-note arpeggio. Main riff is two bars, with the E5 octave and the G F# turnaround on the second bar. Chorus repeats F#5 C5 B5, then E5.",
			coverage: "Clean intro, main riff, verse, pre-chorus, chorus, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [
				guitar({
					id: "dist",
					name: "Distorted Guitar",
					tone: "distorted",
					sections: [
						section("Clean intro", restBars(8), "needs-review"),
						section("Main riff", times(sand, 4), "needs-review"),
						section("Verse", times(sandVerseLine, 4), "needs-review"),
						section("Pre-chorus", sandPre, "needs-review"),
						section("Chorus", times(sandChorus, 2), "needs-review"),
						section("Solo", [
							...times(sand, 4),
							...sandPre,
							...sandChorus
						], "needs-review"),
						section("Outro", times(sand, 4), "needs-review")
					]
				}),
				guitar({
					id: "clean",
					name: "Clean Guitar",
					tone: "clean",
					sections: [
						section("Clean intro", sandClean, "needs-review"),
						section("Main riff", restBars(8), "needs-review"),
						section("Verse", restBars(16), "needs-review"),
						section("Pre-chorus", restBars(4), "needs-review"),
						section("Chorus", restBars(16), "needs-review"),
						section("Solo", restBars(20), "needs-review"),
						section("Outro", restBars(8), "needs-review")
					]
				}),
				guitar({
					id: "lead",
					name: "Lead Guitar",
					tone: "distorted",
					sections: [
						section("Clean intro", restBars(8), "needs-review"),
						section("Main riff", restBars(8), "needs-review"),
						section("Verse", restBars(16), "needs-review"),
						section("Pre-chorus", restBars(4), "needs-review"),
						section("Chorus", restBars(16), "needs-review"),
						section("Solo", times(sandSolo, 10), "needs-review"),
						section("Outro", restBars(8), "needs-review")
					]
				})
			]
		}),
		song("sweet-child-o-mine", {
			id: "sweet-child-o-mine",
			slug: "sweet-child-o-mine",
			title: "Sweet Child O' Mine",
			artist: "Guns N' Roses",
			genre: "Rock",
			difficulty: 3,
			techniques: [],
			featured: true,
			accuracy: "partly-verified",
			accuracyNote: "Eb standard, sounding Db, 125 BPM. Intro cycle is 8 bars: D D C C G G D D, then a short descending ending. Rhythm waits through the first cycle. Chorus is A C D D, and the last chorus bar pushes to D#5. Solo backing is Em C B7 Am, then Em G A C D.",
			coverage: "Intro, verse, chorus, interlude, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "lead",
				name: "Lead Guitar",
				tone: "distorted",
				tuning: HALF,
				sections: [
					section("Intro", sweetIntro, "needs-review"),
					section("Verse", times(sweetLeadVerse, 3), "needs-review"),
					section("Chorus", [...times(sweetLeadChorus, 3), ...sweetLeadChorus], "needs-review"),
					section("Interlude", times(sweetCycle, 1), "needs-review"),
					section("Solo", times(sweetLeadOutro, 18), "needs-review"),
					section("Outro", times(sweetLeadOutro, 8), "needs-review")
				]
			}), guitar({
				id: "rhythm",
				name: "Rhythm Guitar",
				tone: "distorted",
				tuning: HALF,
				sections: [
					section("Intro", [
						...restBars(8),
						...sweetVerseCycle,
						...holdBars(sweetD, 1)
					], "needs-review"),
					section("Verse", times(sweetVerseCycle, 3), "needs-review"),
					section("Chorus", sweetChorusClose, "needs-review"),
					section("Interlude", sweetVerseCycle, "needs-review"),
					section("Solo", [...times(sweetSoloPart1, 4), ...times(sweetSoloPart2, 4)], "needs-review"),
					section("Outro", times(sweetOutroRhythm, 4), "needs-review")
				]
			})]
		}),
		song("wonderwall", {
			id: "wonderwall",
			slug: "wonderwall",
			title: "Wonderwall",
			artist: "Oasis",
			genre: "Rock",
			difficulty: 1,
			techniques: [],
			featured: true,
			accuracy: "partly-verified",
			accuracyNote: "Capo 2, 87 BPM. Shapes are Em7, G, Dsus4, A7sus4, strummed in 16ths, sounding in F# minor.",
			coverage: "Verse, chorus, bridge, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "gtr",
				name: "Acoustic",
				tone: "acoustic",
				capo: 2,
				sections: [
					section("Verse", times(wallVerse, 8), "needs-review"),
					section("Pre-chorus", [...times(wallPre, 2), ...wallWalk], "needs-review"),
					section("Chorus", wallChorusStop, "needs-review"),
					section("Chorus 2", times(wallChorus, 4), "needs-review"),
					section("Outro", times(wallChorus, 4), "needs-review")
				]
			})]
		}),
		song("iron-man", {
			id: "iron-man",
			slug: "iron-man",
			title: "Iron Man",
			artist: "Black Sabbath",
			genre: "Metal",
			difficulty: 1,
			techniques: [],
			accuracy: "partly-verified",
			accuracyNote: "76 BPM. Main riff roots B5, D5, D5, E5, E5, G5 on the low E, then a short walk down. Chorus bar 3 is two B5 hits, then a rising run. Solo backing moves to C# minor.",
			coverage: "Main riff, verse, chorus, pre-solo turnaround, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "riff",
				name: "Rhythm Guitar",
				tone: "distorted",
				sections: [
					section("Intro", ironIntro, "needs-review"),
					section("Main riff", times(iron, 4), "needs-review"),
					section("Verse", times(ironVerse, 8), "needs-review"),
					section("Interlude", times(ironInterlude, 2), "needs-review"),
					section("Chorus", ironChorus, "needs-review"),
					section("Pre-solo", ironTurn, "needs-review"),
					section("Solo", times(ironSoloBack, 4), "needs-review", 96),
					section("Outro", times(iron, 4), "needs-review")
				]
			})]
		}),
		song("stairway-to-heaven", {
			id: "stairway-to-heaven",
			slug: "stairway-to-heaven",
			title: "Stairway to Heaven",
			artist: "Led Zeppelin",
			genre: "Rock",
			difficulty: 3,
			techniques: [],
			accuracy: "needs-review",
			accuracyNote: "Intro is 84 BPM in A minor, written as a 16-bar chord outline rather than a 2-bar loop. Verse uses the open turnaround. Solo is on the electric track and ends on A-string fret 8.",
			coverage: "Intro, verse, 12-string middle, fanfare, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [
				guitar({
					id: "gtr",
					name: "Acoustic",
					tone: "acoustic",
					sections: [
						section("Intro", stairIntro, "needs-review"),
						section("Verse", stairVerse, "needs-review"),
						section("Bridge", restBars(8), "needs-review"),
						section("Fanfare", restBars(4), "needs-review"),
						section("Solo", restBars(8), "needs-review", 108),
						section("Outro", restBars(8), "needs-review", 96)
					]
				}),
				guitar({
					id: "twelve",
					name: "12-string",
					tone: "acoustic",
					sections: [
						section("Intro", restBars(16), "needs-review"),
						section("Verse", restBars(16), "needs-review"),
						section("Bridge", stairMiddle, "needs-review"),
						section("Fanfare", stairFanfare, "needs-review"),
						section("Solo", restBars(8), "needs-review", 108),
						section("Outro", restBars(8), "needs-review", 96)
					]
				}),
				guitar({
					id: "electric",
					name: "Electric Guitar",
					tone: "distorted",
					sections: [
						section("Intro", restBars(16), "needs-review"),
						section("Verse", restBars(16), "needs-review"),
						section("Bridge", restBars(8), "needs-review"),
						section("Fanfare", restBars(4), "needs-review"),
						section("Solo", times(stairSolo, 2), "needs-review", 108),
						section("Outro", stairOutro, "needs-review", 96)
					]
				})
			]
		}),
		song("nothing-else-matters", {
			id: "nothing-else-matters",
			slug: "nothing-else-matters",
			title: "Nothing Else Matters",
			artist: "Metallica",
			genre: "Metal",
			difficulty: 2,
			techniques: [],
			accuracy: "partly-verified",
			accuracyNote: "6/8 at 69 BPM to the dotted quarter. Intro keeps the open-string cell, then the high melody, harmonics, and a 3/8 turnaround. Verse and chorus are one chord per bar.",
			coverage: "Intro, verse, chorus, interlude, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "gtr",
				name: "Fingerstyle",
				tone: "clean",
				sections: [
					section("Intro", nemIntro, "needs-review"),
					section("Verse", nemVerse, "needs-review"),
					section("Chorus", times(nemChorus, 2), "needs-review"),
					section("Interlude", [
						...nemPick(nemEm),
						...nemPick(nemD),
						...nemPick(nemC),
						...nemPick(nemG)
					], "needs-review"),
					section("Solo", restBars(8, 12), "needs-review"),
					section("Outro", nemOutro, "needs-review")
				]
			}), guitar({
				id: "lead",
				name: "Lead Guitar",
				tone: "distorted",
				sections: [
					section("Intro", grid(".*174"), "needs-review"),
					section("Verse", restBars(16, 12), "needs-review"),
					section("Chorus", restBars(8, 12), "needs-review"),
					section("Interlude", restBars(4, 12), "needs-review"),
					section("Solo", times(eighths("5:7 5:8 5:10 5:12 5:10 5:8"), 8), "needs-review"),
					section("Outro", restBars(7, 12), "needs-review")
				]
			})]
		}),
		song("wish-you-were-here", {
			id: "wish-you-were-here",
			slug: "wish-you-were-here",
			title: "Wish You Were Here",
			artist: "Pink Floyd",
			genre: "Rock",
			difficulty: 2,
			techniques: [],
			accuracy: "partly-verified",
			accuracyNote: "60 BPM. Intro and outro chords are the Em7 G A7sus4 vamp. The lead rests while the vocal is in.",
			coverage: "Intro, verse, solo, second verse, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "lead",
				name: "Melody",
				tone: "acoustic",
				sections: [
					section("Intro", wishLeadIntro, "needs-review"),
					section("Verse", restBars(8), "needs-review"),
					section("Solo", times(wishPhrase, 8), "needs-review"),
					section("Verse 2", restBars(8), "needs-review"),
					section("Outro", wishOutroLead, "needs-review")
				]
			}), guitar({
				id: "chords",
				name: "Chords",
				tone: "acoustic",
				sections: [
					section("Intro", wishIntroChords, "needs-review"),
					section("Verse", wishChords, "needs-review"),
					section("Solo", wishIntroChords, "needs-review"),
					section("Verse 2", wishChords, "needs-review"),
					section("Outro", wishIntroChords, "needs-review")
				]
			})]
		}),
		song("hotel-california", {
			id: "hotel-california",
			slug: "hotel-california",
			title: "Hotel California",
			artist: "Eagles",
			genre: "Rock",
			difficulty: 2,
			techniques: [],
			accuracy: "partly-verified",
			accuracyNote: "74 BPM, B minor. The 12-string part is a broken arpeggio at capo 7. Chorus is C G B7 Em, then C G Am B7. Lead rests through the first 8 intro bars.",
			coverage: "Intro, verse, chorus, solo, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "arp",
				name: "Arpeggio",
				tone: "clean",
				capo: 7,
				sections: [
					section("Intro", times(hotelCycle, 2), "needs-review"),
					section("Verse", times(hotelCycle, 2), "needs-review"),
					section("Chorus", hotelChorus, "needs-review"),
					section("Verse 2", times(hotelCycle, 2), "needs-review"),
					section("Chorus 2", hotelChorus, "needs-review"),
					section("Verse 3", times(hotelCycle, 2), "needs-review"),
					section("Solo", times(hotelCycle, 5), "needs-review")
				]
			}), guitar({
				id: "lead",
				name: "Lead Guitar",
				tone: "clean",
				capo: 0,
				sections: [
					section("Intro", [...restBars(8), ...times(hotelLeadFill, 8)], "needs-review"),
					section("Verse", times(hotelLeadFill, 16), "needs-review"),
					section("Chorus", times(hotelChorusFill, 8), "needs-review"),
					section("Verse 2", times(hotelLeadFill, 16), "needs-review"),
					section("Chorus 2", times(hotelChorusFill, 8), "needs-review"),
					section("Verse 3", times(hotelLeadFill, 16), "needs-review"),
					section("Solo", [
						...times(hotelFelder, 16),
						...times(hotelWalsh, 16),
						...times(hotelHarmony, 8)
					], "needs-review")
				]
			})]
		}),
		song("blackbird", {
			id: "blackbird",
			slug: "blackbird",
			title: "Blackbird",
			artist: "The Beatles",
			genre: "Folk",
			difficulty: 3,
			techniques: [],
			accuracy: "needs-review",
			accuracyNote: "Standard tuning, G major, 94 BPM, no capo. Verse keeps the opening two bars, then the chromatic tenth walk, with 3/4 and 2/4 bars in the climb and descent.",
			coverage: "Intro, verse, bridge, interlude, and outro.",
			attribution: "Original fret² transcription of the recording.",
			ownership: "Transcription written for fret²",
			tracks: [guitar({
				id: "gtr",
				name: "Fingerstyle",
				tone: "acoustic",
				sections: [
					section("Intro", birdIntro, "needs-review"),
					section("Verse", birdVerse, "needs-review"),
					section("Bridge", birdBridge, "needs-review"),
					section("Interlude", birdInterlude, "needs-review"),
					section("Outro", birdOutro, "needs-review")
				]
			})]
		})
	],
	...STRUCTURE,
	greensleeves,
	scarborough,
	risingSun
]);
function norm(s) {
	return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function findChecked(query) {
	const q = norm(query);
	if (!q) return void 0;
	const exactTitle = CHECKED.find((s) => q === norm(s.title) || q === `${norm(s.title)} ${norm(s.artist)}` || q === `${norm(s.title)} by ${norm(s.artist)}`);
	if (exactTitle) return exactTitle;
	const titled = CHECKED.filter((s) => q.includes(norm(s.title)));
	if (titled.length === 1) return titled[0];
	if (titled.length > 1) return titled.find((s) => q.includes(norm(s.artist))) ?? void 0;
}
function getCheckedBySlug(slug) {
	const n = norm(slug.replace(/-/g, " "));
	return CHECKED.find((s) => s.slug === slug || s.id === slug || norm(s.title) === n);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/gate-session-marker-CVebZ27w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATALOG = CHECKED;
var GENRES = [...new Set(CATALOG.map((s) => s.genre))];
function getBySlug(slug) {
	return getCheckedBySlug(slug);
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
function findUserSong(title, artist) {
	const t = title.trim().toLowerCase();
	const a = artist.trim().toLowerCase();
	if (!t) return void 0;
	return loadUserTabs().find((tab) => tab.title.trim().toLowerCase() === t && tab.artist.trim().toLowerCase() === a);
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
/**
* Escapes a character if it has a special meaning in regular expressions
* and returns the character as is if it doesn't
*/
function escapeRegExpChar(char) {
	if (char === "-" || char === "^" || char === "$" || char === "+" || char === "." || char === "(" || char === ")" || char === "|" || char === "[" || char === "]" || char === "{" || char === "}" || char === "*" || char === "?" || char === "\\") return `\\${char}`;
	else return char;
}
/**
* Escapes all characters in a given string that have a special meaning in regular expressions
*/
function escapeRegExpString(str) {
	let result = "";
	for (let i = 0; i < str.length; i++) result += escapeRegExpChar(str[i]);
	return result;
}
/**
* Transforms one or more glob patterns into a RegExp pattern
*/
function transform(pattern, separator = true) {
	if (Array.isArray(pattern)) return `(?:${pattern.map((p) => `^${transform(p, separator)}$`).join("|")})`;
	let separatorSplitter = "";
	let separatorMatcher = "";
	let wildcard = ".";
	if (separator === true) {
		separatorSplitter = "/";
		separatorMatcher = "[/\\\\]";
		wildcard = "[^/\\\\]";
	} else if (separator) {
		separatorSplitter = separator;
		separatorMatcher = escapeRegExpString(separatorSplitter);
		if (separatorMatcher.length > 1) {
			separatorMatcher = `(?:${separatorMatcher})`;
			wildcard = `((?!${separatorMatcher}).)`;
		} else wildcard = `[^${separatorMatcher}]`;
	}
	const requiredSeparator = separator ? `${separatorMatcher}+?` : "";
	const optionalSeparator = separator ? `${separatorMatcher}*?` : "";
	const segments = separator ? pattern.split(separatorSplitter) : [pattern];
	let result = "";
	for (let s = 0; s < segments.length; s++) {
		const segment = segments[s];
		const nextSegment = segments[s + 1];
		let currentSeparator = "";
		if (!segment && s > 0) continue;
		if (separator) if (s === segments.length - 1) currentSeparator = optionalSeparator;
		else if (nextSegment !== "**") currentSeparator = requiredSeparator;
		else currentSeparator = "";
		if (separator && segment === "**") {
			if (currentSeparator) {
				result += s === 0 ? "" : currentSeparator;
				result += `(?:${wildcard}*?${currentSeparator})*?`;
			}
			continue;
		}
		for (let c = 0; c < segment.length; c++) {
			const char = segment[c];
			if (char === "\\") {
				if (c < segment.length - 1) {
					result += escapeRegExpChar(segment[c + 1]);
					c++;
				}
			} else if (char === "?") result += wildcard;
			else if (char === "*") result += `${wildcard}*?`;
			else result += escapeRegExpChar(char);
		}
		result += currentSeparator;
	}
	return result;
}
function isMatch(regexp, sample) {
	if (typeof sample !== "string") throw new TypeError(`Sample must be a string, but ${typeof sample} given`);
	return regexp.test(sample);
}
/**
* Compiles one or more glob patterns into a RegExp and returns an isMatch function.
* The isMatch function takes a sample string as its only argument and returns `true`
* if the string matches the pattern(s).
*
* ```js
* wildcardMatch('src/*.js')('src/index.js') //=> true
* ```
*
* ```js
* const isMatch = wildcardMatch('*.example.com', '.')
* isMatch('foo.example.com') //=> true
* isMatch('foo.bar.com') //=> false
* ```
*/
function wildcardMatch(pattern, options) {
	if (typeof pattern !== "string" && !Array.isArray(pattern)) throw new TypeError(`The first argument must be a single pattern string or an array of patterns, but ${typeof pattern} given`);
	if (typeof options === "string" || typeof options === "boolean") options = { separator: options };
	if (arguments.length === 2 && !(typeof options === "undefined" || typeof options === "object" && options !== null && !Array.isArray(options))) throw new TypeError(`The second argument must be an options object or a string/boolean separator, but ${typeof options} given`);
	options = options || {};
	if (options.separator === "\\") throw new Error("\\ is not a valid separator because it is used for escaping. Try setting the separator to `true` instead");
	const regexpPattern = transform(pattern, options.separator);
	const regexp = new RegExp(`^${regexpPattern}$`, options.flags);
	const fn = isMatch.bind(null, regexp);
	fn.options = options;
	fn.pattern = pattern;
	fn.regexp = regexp;
	return fn;
}
var SLASH_CHAR_CODE = "/".charCodeAt(0);
/**
* Minimal loopback check for dev scheme inference only. Reachable from
* `client/config.ts` via `getBaseURL`, so we MUST NOT import the full
* `@better-auth/core/utils/host` classifier here: its `utils/ip` dependency
* on zod would leak into the client bundle (see `e2e/smoke/test/vite.spec.ts`).
*
* Server-side SSRF/loopback checks (oauth redirect matching, trusted-origin
* resolution, electron fetch gate) continue to use the authoritative
* `isLoopbackHost` from `@better-auth/core/utils/host`. This helper's only
* job is picking `http` vs `https` for dev ergonomics.
*/
function isLoopbackForDevScheme(host) {
	const hostname = host.replace(/:\d+$/, "").replace(/^\[|\]$/g, "").toLowerCase();
	return hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "::1" || hostname.startsWith("127.");
}
function trimTrailingSlashes(value) {
	let end = value.length;
	while (end > 0 && value.charCodeAt(end - 1) === SLASH_CHAR_CODE) end--;
	return end === value.length ? value : value.slice(0, end);
}
function checkHasPath(url) {
	try {
		return (trimTrailingSlashes(new URL(url).pathname) || "/") !== "/";
	} catch {
		throw new BetterAuthError(`Invalid base URL: ${url}. Please provide a valid base URL.`);
	}
}
function assertHasProtocol(url) {
	try {
		const parsedUrl = new URL(url);
		if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") throw new BetterAuthError(`Invalid base URL: ${url}. URL must include 'http://' or 'https://'`);
	} catch (error) {
		if (error instanceof BetterAuthError) throw error;
		throw new BetterAuthError(`Invalid base URL: ${url}. Please provide a valid base URL.`, { cause: error });
	}
}
function withPath(url, path = "/api/auth") {
	assertHasProtocol(url);
	if (checkHasPath(url)) return url;
	const trimmedUrl = trimTrailingSlashes(url);
	if (!path || path === "/") return trimmedUrl;
	path = path.startsWith("/") ? path : `/${path}`;
	return `${trimmedUrl}${path}`;
}
function validateProxyHeader(header, type) {
	if (!header || header.trim() === "") return false;
	if (type === "proto") return header === "http" || header === "https";
	if (type === "host") {
		if ([
			/\.\./,
			/\0/,
			/[\s]/,
			/^[.]/,
			/[<>'"]/,
			/javascript:/i,
			/file:/i,
			/data:/i
		].some((pattern) => pattern.test(header))) return false;
		return /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*(:[0-9]{1,5})?$/.test(header) || /^(\d{1,3}\.){3}\d{1,3}(:[0-9]{1,5})?$/.test(header) || /^\[[0-9a-fA-F:]+\](:[0-9]{1,5})?$/.test(header) || /^localhost(:[0-9]{1,5})?$/i.test(header);
	}
	return false;
}
function getBaseURL(url, path, request, loadEnv, trustedProxyHeaders) {
	if (url) return withPath(url, path);
	if (loadEnv !== false) {
		const fromEnv = env.BETTER_AUTH_URL || env.NEXT_PUBLIC_BETTER_AUTH_URL || env.PUBLIC_BETTER_AUTH_URL || env.NUXT_PUBLIC_BETTER_AUTH_URL || env.NUXT_PUBLIC_AUTH_URL || (env.BASE_URL !== "/" ? env.BASE_URL : void 0);
		if (fromEnv) return withPath(fromEnv, path);
	}
	const fromRequest = request?.headers.get("x-forwarded-host");
	const fromRequestProto = request?.headers.get("x-forwarded-proto");
	if (fromRequest && fromRequestProto && trustedProxyHeaders) {
		if (validateProxyHeader(fromRequestProto, "proto") && validateProxyHeader(fromRequest, "host")) try {
			return withPath(`${fromRequestProto}://${fromRequest}`, path);
		} catch (_error) {}
	}
	if (request) {
		const url = getOrigin(request.url);
		if (!url) throw new BetterAuthError("Could not get origin from request. Please provide a valid base URL.");
		return withPath(url, path);
	}
	if (typeof window !== "undefined" && window.location) return withPath(window.location.origin, path);
}
function getOrigin(url) {
	try {
		const parsedUrl = new URL(url);
		return parsedUrl.origin === "null" ? null : parsedUrl.origin;
	} catch {
		return null;
	}
}
function getProtocol(url) {
	try {
		return new URL(url).protocol;
	} catch {
		return null;
	}
}
function getHost(url) {
	try {
		return new URL(url).host;
	} catch {
		return null;
	}
}
/**
* Checks if the baseURL config is a dynamic config object
*/
function isDynamicBaseURLConfig(config) {
	return typeof config === "object" && config !== null && "allowedHosts" in config && Array.isArray(config.allowedHosts);
}
/**
* Check if a value is a `Request`
* - `instanceof`: works for native Request instances
* - `toString`: handles where instanceof check fails but the object is still a
*   valid Request (e.g. cross-realm, polyfills). Paired with a shape check so
*   an object that only spoofs `Symbol.toStringTag` without the real shape is
*   rejected before downstream code tries to read `.headers` / `.url`.
*
* @param value The value to check
* @returns `true` if the value is a Request instance
*/
function isRequestLike(value) {
	if (value instanceof Request) return true;
	if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Request]") return false;
	const v = value;
	return typeof v.url === "string" && typeof v.headers === "object" && v.headers !== null && typeof v.headers.get === "function";
}
/**
* Extracts the host from a `Request` or `Headers`.
* Honors `x-forwarded-host` only when `trustedProxyHeaders` is enabled,
* then falls back to the `host` header and finally the request URL.
*/
function getHostFromSource(source, trustedProxyHeaders) {
	const headers = isRequestLike(source) ? source.headers : source;
	if (trustedProxyHeaders) {
		const forwardedHost = headers.get("x-forwarded-host");
		if (forwardedHost && validateProxyHeader(forwardedHost, "host")) return forwardedHost;
	}
	const host = headers.get("host");
	if (host && validateProxyHeader(host, "host")) return host;
	if (isRequestLike(source)) try {
		return new URL(source.url).host;
	} catch {
		return null;
	}
	return null;
}
/**
* Extracts the protocol from a `Request` or `Headers`.
* Honors `x-forwarded-proto` only when `trustedProxyHeaders` is enabled,
* then falls back to the request URL, then to "https".
*/
function getProtocolFromSource(source, configProtocol, trustedProxyHeaders) {
	if (configProtocol === "http" || configProtocol === "https") return configProtocol;
	const headers = isRequestLike(source) ? source.headers : source;
	if (trustedProxyHeaders) {
		const forwardedProto = headers.get("x-forwarded-proto");
		if (forwardedProto && validateProxyHeader(forwardedProto, "proto")) return forwardedProto;
	}
	if (isRequestLike(source)) try {
		const url = new URL(source.url);
		if (url.protocol === "http:" || url.protocol === "https:") return url.protocol.slice(0, -1);
	} catch {}
	const host = getHostFromSource(source, trustedProxyHeaders);
	if (host && isLoopbackForDevScheme(host)) return "http";
	return "https";
}
/**
* Matches a hostname against a host pattern.
* Supports wildcard patterns like `*.vercel.app` or `preview-*.myapp.com`.
*
* @param host The hostname to test (e.g., "myapp.com", "preview-123.vercel.app")
* @param pattern The host pattern (e.g., "myapp.com", "*.vercel.app")
* @returns {boolean} true if the host matches the pattern, false otherwise.
*
* @example
* ```ts
* matchesHostPattern("myapp.com", "myapp.com") // true
* matchesHostPattern("preview-123.vercel.app", "*.vercel.app") // true
* matchesHostPattern("preview-123.myapp.com", "preview-*.myapp.com") // true
* matchesHostPattern("evil.com", "myapp.com") // false
* ```
*/
var matchesHostPattern = (host, pattern) => {
	if (!host || !pattern) return false;
	const normalizedHost = host.replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
	const normalizedPattern = pattern.replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
	if (normalizedPattern.includes("*") || normalizedPattern.includes("?")) return wildcardMatch(normalizedPattern)(normalizedHost);
	return normalizedHost.toLowerCase() === normalizedPattern.toLowerCase();
};
/**
* Resolves the base URL from a dynamic config based on the incoming request.
* Validates the derived host against the allowedHosts allowlist.
*
* @param config The dynamic base URL config
* @param request The incoming request
* @param basePath The base path to append
* @returns The resolved base URL with path
* @throws BetterAuthError if host is not in allowedHosts and no fallback is set
*/
function resolveDynamicBaseURL(config, source, basePath, trustedProxyHeaders) {
	const host = getHostFromSource(source, trustedProxyHeaders);
	if (!host) {
		if (config.fallback) return withPath(config.fallback, basePath);
		throw new BetterAuthError("Could not determine host from request headers. Please provide a fallback URL in your baseURL config.");
	}
	if (config.allowedHosts.some((pattern) => matchesHostPattern(host, pattern))) return withPath(`${getProtocolFromSource(source, config.protocol, trustedProxyHeaders)}://${host}`, basePath);
	if (config.fallback) return withPath(config.fallback, basePath);
	throw new BetterAuthError(`Host "${host}" is not in the allowed hosts list. Allowed hosts: ${config.allowedHosts.join(", ")}. Add this host to your allowedHosts config or provide a fallback URL.`);
}
/**
* Resolves the base URL from any config type (static string or dynamic object).
* This is the main entry point for base URL resolution.
*
* @param config The base URL config (string or object)
* @param basePath The base path to append
* @param request Optional request for dynamic resolution
* @param loadEnv Whether to load from environment variables
* @param trustedProxyHeaders Whether to trust proxy headers (for legacy behavior)
* @returns The resolved base URL with path
*/
function resolveBaseURL(config, basePath, source, loadEnv, trustedProxyHeaders) {
	if (isDynamicBaseURLConfig(config)) {
		if (source) return resolveDynamicBaseURL(config, source, basePath, trustedProxyHeaders);
		if (config.fallback) return withPath(config.fallback, basePath);
		return getBaseURL(void 0, basePath, void 0, loadEnv, trustedProxyHeaders);
	}
	const request = isRequestLike(source) ? source : void 0;
	if (typeof config === "string") return getBaseURL(config, basePath, request, loadEnv, trustedProxyHeaders);
	return getBaseURL(void 0, basePath, request, loadEnv, trustedProxyHeaders);
}
var PACKAGE_VERSION = "1.6.33";
var GENERIC_OAUTH_ERROR_CODES = defineErrorCodes({
	INVALID_OAUTH_CONFIGURATION: "Invalid OAuth configuration",
	TOKEN_URL_NOT_FOUND: "Invalid OAuth configuration. Token URL not found.",
	PROVIDER_CONFIG_NOT_FOUND: "No config found for provider",
	PROVIDER_ID_REQUIRED: "Provider ID is required",
	INVALID_OAUTH_CONFIG: "Invalid OAuth configuration.",
	SESSION_REQUIRED: "Session is required",
	ISSUER_MISMATCH: "OAuth issuer mismatch. The authorization server issuer does not match the expected value (RFC 9207).",
	ISSUER_MISSING: "OAuth issuer parameter missing. The authorization server did not include the required iss parameter (RFC 9207)."
});
/**
* Client-readable marker for gate-materialized sessions ("Sign in with Grok"
* zero-click sessions minted by `gate-session.server.ts`). Signing out of a
* gate session is a no-op — the next request re-materializes it from
* `x-grok-identity` — so `UserButton` uses this to hide its sign-out control.
* `__Host-` prefixed like the other auth cookies: browsers reject a `__Host-`
* cookie carrying a `Domain`, so an untrusted sibling `*.grok.me` app cannot
* plant a parent-domain copy that the host-only clear could never expire.
* Client-safe: no server imports.
*/
var GATE_SESSION_MARKER_COOKIE = "__Host-grok_gate_session";
function hasGateSessionMarker() {
	if (typeof document === "undefined") return false;
	return document.cookie.split(";").some((pair) => pair.trim().startsWith(`${GATE_SESSION_MARKER_COOKIE}=`));
}
//#endregion
export { sixteenthsPerBar as A, saveUserTab as C, CHECKED as D, wildcardMatch as E, findChecked as O, resolveBaseURL as S, useTheme as T, isRequestLike as _, PACKAGE_VERSION as a, loadUserTabs as b, findTab as c, getBySlug as d, getHost as f, isDynamicBaseURLConfig as g, hasGateSessionMarker as h, GENRES as i, getCheckedBySlug as k, findUserSong as l, getProtocol as m, GATE_SESSION_MARKER_COOKIE as n, ThemeProvider as o, getOrigin as p, GENERIC_OAUTH_ERROR_CODES as r, deleteUserTab as s, CATALOG as t, getBaseURL as u, loadFavorites as v, toggleFavorite as w, pushRecent as x, loadRecent as y };
