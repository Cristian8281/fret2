//#region node_modules/.nitro/vite/services/ssr/assets/tracks-Do3kziB2.js
function trackTuning(song, track) {
	return track.tuning?.length ? track.tuning : song.tuning;
}
function trackCapo(song, track) {
	return track.capo ?? song.capo ?? 0;
}
function trackTone(song, track) {
	if (track.tone) return track.tone;
	if (track.instrument === "bass") return "clean";
	if (song.genre === "Metal") return "distorted";
	if (song.genre === "Traditional" || song.genre === "Folk") return "acoustic";
	return "clean";
}
//#endregion
export { trackTone as n, trackTuning as r, trackCapo as t };
