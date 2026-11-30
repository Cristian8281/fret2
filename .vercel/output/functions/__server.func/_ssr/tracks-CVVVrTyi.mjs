//#region node_modules/.nitro/vite/services/ssr/assets/tracks-CVVVrTyi.js
/** Chart labels say Guitar, never the abbreviation Gtr. */
function displayTrackName(name) {
	return name.replace(/\bGtr\b/g, "Guitar");
}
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
export { trackTuning as i, trackCapo as n, trackTone as r, displayTrackName as t };
