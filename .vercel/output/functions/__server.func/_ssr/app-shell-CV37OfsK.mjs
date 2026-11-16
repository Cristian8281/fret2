import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link, p as useRouterState, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as useTheme } from "./router-DbsG1AgE.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-shell-CV37OfsK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var THEMES = [
	"stage",
	"vintage",
	"metal",
	"acoustic"
];
var THEME_LABEL = {
	stage: "Stage Dark",
	vintage: "Vintage Amp",
	metal: "Metal Stage",
	acoustic: "Acoustic Warm"
};
function cn(...parts) {
	return twMerge(parts.filter(Boolean).join(" "));
}
function FretForgeMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "3",
				y: "6",
				width: "26",
				height: "20",
				rx: "2",
				fill: "currentColor",
				opacity: "0.12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 10h20M6 16h20M6 22h20M10 8v16M16 8v16M22 8v16",
				stroke: "currentColor",
				strokeWidth: "1.2",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "16",
				r: "2.2",
				fill: "var(--ff-amber)"
			})
		]
	});
}
var NAV = [
	{
		to: "/",
		label: "Rack"
	},
	{
		to: "/workshop",
		label: "Workshop"
	},
	{
		to: "/tuner",
		label: "Tuner"
	},
	{
		to: "/chords",
		label: "Chords"
	},
	{
		to: "/my",
		label: "My Tabs"
	}
];
function AppShell({ children }) {
	const { theme, setTheme } = useTheme();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	function submitSearch(e) {
		e.preventDefault();
		const query = q.trim();
		if (!query) return;
		navigate({
			to: "/forge",
			search: { q: query }
		});
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2 text-fg no-underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FretForgeMark, { className: "size-8 text-amber" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl tracking-[0.18em]",
							children: "FRETFORGE"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "ml-4 hidden items-center gap-1 md:flex",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: cn("rounded-sm px-3 py-2 text-sm text-muted no-underline transition-colors duration-150", pathname === item.to && "bg-panel text-fg"),
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: submitSearch,
						className: "ml-auto hidden min-w-0 flex-1 md:block md:max-w-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Generate a tab for any song…",
							className: "h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-amber"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: theme,
						onChange: (e) => setTheme(e.target.value),
						className: "hidden h-11 rounded-md border border-border bg-surface px-2 text-xs text-muted md:block",
						"aria-label": "Theme",
						children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: t,
							children: THEME_LABEL[t]
						}, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ml-auto inline-flex size-11 items-center justify-center rounded-md border border-border bg-surface md:hidden",
						onClick: () => setOpen((v) => !v),
						"aria-label": "Menu",
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
					})
				]
			}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border px-4 py-3 md:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: submitSearch,
						className: "mb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Generate a tab…",
							className: "h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg outline-none"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							onClick: () => setOpen(false),
							className: "rounded-sm px-2 py-3 text-sm text-fg no-underline",
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: theme,
						onChange: (e) => setTheme(e.target.value),
						className: "mt-2 h-11 w-full rounded-md border border-border bg-surface px-2 text-sm",
						children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: t,
							children: THEME_LABEL[t]
						}, t))
					})
				]
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children })]
	});
}
//#endregion
export { AppShell as t };
