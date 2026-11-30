import { Dt as ZodISODateTime, Et as ZodBoolean, Jt as _isoDateTime, Kt as _coercedBoolean, Ot as ZodString, qt as _coercedString } from "./@better-auth/core+[...].mjs";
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
