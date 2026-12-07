//#region node_modules/.nitro/vite/services/ssr/assets/playback-knobs-BoEh2kk-.js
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
//#endregion
export { playbackKnobLabel as n, PLAYBACK_KNOBS as t };
