import { b as Link, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as useCurrentUserState } from "./app-shell-Ig5hsjxT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/need-account-DumP_jIW.js
var import_jsx_runtime = require_jsx_runtime();
function useAccount() {
	return useCurrentUserState();
}
function NeedAccount({ line }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-sm border border-border px-4 py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: line
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/login",
			className: "mt-3 inline-block text-sm text-fg",
			children: "Sign in"
		})]
	});
}
//#endregion
export { useAccount as n, NeedAccount as t };
