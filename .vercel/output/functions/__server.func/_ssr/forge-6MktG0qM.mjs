import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate, X as require_react, w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as StageSpinner, h as Route$16, l as openFromQuery } from "./router-CsBZZTl_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/forge-6MktG0qM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ForgeRedirect() {
	const { q } = Route$16.useSearch();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		const text = q?.trim();
		if (!text) {
			navigate({
				to: "/",
				replace: true
			});
			return;
		}
		const opened = openFromQuery(text);
		navigate({
			to: "/tab/$slug",
			params: { slug: opened.slug },
			replace: true
		});
	}, [q, navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center bg-black text-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageSpinner, {})
	});
}
//#endregion
export { ForgeRedirect as component };
