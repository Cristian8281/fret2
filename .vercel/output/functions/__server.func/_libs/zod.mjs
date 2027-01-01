import { Ct as ZodISODateTime, Gt as _isoDateTime, St as ZodBoolean, Ut as _coercedBoolean, Wt as _coercedString, wt as ZodString } from "./@better-auth/core+[...].mjs";
//#region node_modules/zod/v4/classic/iso.js
function datetime(params) {
	return _isoDateTime(ZodISODateTime, params);
}
//#endregion
//#region node_modules/zod/v4/classic/coerce.js
function string(params) {
	return _coercedString(ZodString, params);
}
function boolean(params) {
	return _coercedBoolean(ZodBoolean, params);
}
//#endregion
export { string as n, datetime as r, boolean as t };
