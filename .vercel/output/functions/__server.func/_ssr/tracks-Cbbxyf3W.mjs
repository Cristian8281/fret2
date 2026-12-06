//#region node_modules/.nitro/vite/services/ssr/assets/tracks-Cbbxyf3W.js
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
var TONE_NAMES = /* @__PURE__ */ new Set([
	"acoustic",
	"clean",
	"distorted"
]);
/** A saved or linked "lo-fi" choice is not a tone. Callers use the song default instead. */
function normalizeGuitarTone(value, fallback) {
	if (typeof value !== "string") return fallback;
	const raw = value.trim().toLowerCase().replace(/[\s_]/g, "-");
	if (raw === "lo-fi" || raw === "lofi") return fallback;
	return TONE_NAMES.has(raw) ? raw : fallback;
}
function trackTone(song, track) {
	const fallback = track.instrument === "bass" ? "clean" : song.genre === "Metal" ? "distorted" : song.genre === "Traditional" || song.genre === "Folk" ? "acoustic" : "clean";
	if (track.tone) return normalizeGuitarTone(track.tone, fallback);
	return fallback;
}
//#endregion
export { trackTuning as i, trackCapo as n, trackTone as r, displayTrackName as t };
