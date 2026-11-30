//#region node_modules/.nitro/vite/services/ssr/assets/plan-D0IFHgOK.js
var KEY = "fretforge.plan";
var FREE_FACES = [
	"dial",
	"digital",
	"classical"
];
function loadPlan() {
	if (typeof window === "undefined") return "free";
	return window.localStorage.getItem(KEY) === "premium" ? "premium" : "free";
}
function savePlan(plan) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, plan);
}
function isFaceFree(id) {
	return FREE_FACES.includes(id);
}
//#endregion
export { loadPlan as n, savePlan as r, isFaceFree as t };
