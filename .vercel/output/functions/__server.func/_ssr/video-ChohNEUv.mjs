import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as saveUserTab } from "./gate-session-marker-CVebZ27w.mjs";
import { t as AppShell } from "./app-shell-COFoXY10.mjs";
import { t as TabStaff } from "./tab-staff-BeBUO_Tl.mjs";
import { t as blankTab } from "./blank-L1PM54QH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/video-ChohNEUv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VideoPage() {
	const navigate = useNavigate();
	const video = (0, import_react.useRef)(null);
	const [clicks, setClicks] = (0, import_react.useState)([]);
	const [tab, setTab] = (0, import_react.useState)(() => blankTab({
		title: "Video guess",
		artist: "My take",
		source: "user"
	}));
	const [status, setStatus] = (0, import_react.useState)("Click the nut, the 12th fret, then the two outer strings.");
	function onVidClick(e) {
		const el = video.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const pt = {
			x: (e.clientX - r.left) / r.width,
			y: (e.clientY - r.top) / r.height
		};
		const next = [...clicks, pt].slice(0, 4);
		setClicks(next);
		if (next.length < 4) {
			setStatus([
				"Nut",
				"12th fret",
				"Outer string one",
				"Outer string two"
			][next.length] + " next.");
			return;
		}
		const [nut, twelfth, s0, s5] = next;
		const neckLen = Math.hypot(twelfth.x - nut.x, twelfth.y - nut.y) || 1;
		const stringSpan = Math.hypot(s5.x - s0.x, s5.y - s0.y) || 1;
		const guessX = (nut.x + twelfth.x) / 2;
		const guessY = (s0.y + s5.y) / 2;
		const along = Math.max(0, Math.min(1, Math.hypot(guessX - nut.x, guessY - nut.y) / neckLen));
		const across = Math.max(0, Math.min(1, Math.hypot(guessX - s0.x, guessY - s0.y) / stringSpan));
		const fret = Math.round(along * 12);
		const stringIdx = Math.round(across * 5);
		const nextTab = blankTab({
			title: "Video guess",
			artist: "My take",
			source: "user",
			tracks: [{
				id: "gtr",
				name: "Guitar",
				instrument: "guitar6",
				sections: [{
					name: "Motion guess",
					cols: [{
						d: 4,
						n: [{
							s: stringIdx,
							f: fret
						}]
					}]
				}]
			}]
		});
		setTab(nextTab);
		setStatus(`Guess: string ${stringIdx + 1}, fret ${fret}. Not a hand-tracking model.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Video"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-sm text-muted",
				children: "Upload a clip. Click the nut, the 12th fret, and the two outer strings. Frets are estimated from motion inside that neck and labeled a guess."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "video/*",
				className: "mt-6 block text-sm",
				onChange: (e) => {
					const file = e.target.files?.[0];
					if (!file || !video.current) return;
					video.current.src = URL.createObjectURL(file);
					setClicks([]);
					setStatus("Click the nut, the 12th fret, then the two outer strings.");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: video,
				controls: true,
				className: "mt-4 max-h-80 w-full rounded-sm border border-border bg-black",
				onClick: onVidClick
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: status
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStaff, { tab })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-4 h-11 rounded-md bg-amber px-4 text-sm text-bg",
				onClick: () => {
					saveUserTab(tab);
					navigate({
						to: "/workshop",
						search: { id: tab.id }
					});
				},
				children: "Correct in workshop"
			})
		]
	}) });
}
//#endregion
export { VideoPage as component };
