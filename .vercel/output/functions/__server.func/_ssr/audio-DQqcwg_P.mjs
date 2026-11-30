import { B as soundingFret, P as fretFreq, R as sixteenthsPerSecond } from "./router-tPNi_B6F.mjs";
import { n as trackTone, r as trackTuning, t as trackCapo } from "./tracks-Do3kziB2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audio-DQqcwg_P.js
function hashSeed(freq, tone, salt = 1) {
	return Math.round(freq * 10) ^ (tone === "acoustic" ? 17 : tone === "clean" ? 53 : 97) ^ salt || 1;
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function onePole(x, y, coeff) {
	return (1 - coeff) * x + coeff * y;
}
/**
* Plucked string plus a tone-specific amp.
* Acoustic: body resonances. Clean: light amp and a cab lowpass.
* Distorted: high-gain waveshaper and a tighter cab filter.
* No sampled recording is used.
*/
function renderPluck(opts) {
	const { freq, sampleRate, seconds, tone, palm, velocity } = opts;
	const n = Math.max(1, Math.floor(sampleRate * seconds));
	const out = new Float32Array(n);
	const period = Math.max(2, Math.round(sampleRate / Math.max(40, freq)));
	const line = new Float32Array(period);
	const rand = mulberry32(opts.seed ?? hashSeed(freq, tone));
	for (let i = 0; i < period; i++) line[i] = (rand() * 2 - 1) * velocity;
	let low = 0;
	const damp = palm ? .86 : tone === "distorted" ? .997 : tone === "clean" ? .994 : .998;
	const bright = palm ? .15 : tone === "acoustic" ? .72 : tone === "clean" ? .4 : .5;
	const bodyA = tone === "acoustic" ? 98 : 140;
	const bodyB = tone === "acoustic" ? 210 : 380;
	const bodyC = tone === "acoustic" ? 430 : 900;
	const wA = 2 * Math.PI * bodyA / sampleRate;
	const wB = 2 * Math.PI * bodyB / sampleRate;
	const wC = 2 * Math.PI * bodyC / sampleRate;
	let a1 = 0;
	let a2 = 0;
	let b1 = 0;
	let b2 = 0;
	let c1 = 0;
	let c2 = 0;
	const cabCut = Math.exp(-2 * Math.PI * (tone === "distorted" ? 2800 : tone === "clean" ? 4500 : 9e3) / sampleRate);
	const cabHp = Math.exp(-2 * Math.PI * (tone === "acoustic" ? 70 : 110) / sampleRate);
	let lp = 0;
	let hpX = 0;
	for (let i = 0; i < n; i++) {
		const idx = i % period;
		const prev = line[(idx - 1 + period) % period];
		low = bright * line[idx] + (1 - bright) * low;
		const nxt = damp * .5 * (low + prev);
		line[idx] = nxt;
		const bodyDamp = tone === "acoustic" ? .996 : .99;
		a1 = a1 * bodyDamp + wA * (nxt - a2);
		a2 = a2 * bodyDamp + wA * a1;
		b1 = b1 * bodyDamp + wB * (nxt - b2);
		b2 = b2 * bodyDamp + wB * b1;
		c1 = c1 * .992 + wC * (nxt - c2);
		c2 = c2 * .992 + wC * c1;
		let sample = nxt;
		if (tone === "acoustic") sample = nxt * .55 + a2 * .55 + b2 * .28 + c2 * .16;
		else if (tone === "clean") sample = Math.tanh(nxt * 2.4 + b2 * .15) * .7;
		else sample = Math.tanh(nxt * 14) + .18 * Math.tanh(nxt * 14) ** 2;
		hpX = onePole(sample, hpX, cabHp);
		lp = onePole(sample - hpX, lp, cabCut);
		const edge = Math.min(1, i / 24, (n - i) / 48);
		out[i] = lp * edge * (tone === "distorted" ? .45 : .9);
	}
	return out;
}
function ensureCtx(existing) {
	if (existing && existing.state !== "closed") return existing;
	return new AudioContext();
}
function scheduleSong(tab, opts) {
	const events = [];
	const view = [];
	let whenSec = 0;
	const tracks = tab.tracks;
	const sectionCount = Math.max(...tracks.map((t) => t.sections.length), 0);
	const sections = opts.sectionIndex == null ? [...Array(sectionCount).keys()] : [opts.sectionIndex];
	const tempoScale = tab.bpm > 0 ? opts.tempo / tab.bpm : 1;
	for (const sectionIndex of sections) {
		const sectionBpm = ((tracks[opts.trackIndex]?.sections[sectionIndex] ?? tracks[0]?.sections[sectionIndex])?.bpm ?? tab.bpm) * tempoScale;
		const rate = sixteenthsPerSecond(sectionBpm, tab.timeSig);
		const span = tracks[opts.trackIndex]?.sections[sectionIndex]?.cols.reduce((sum, col) => sum + col.d, 0) ?? 0;
		tracks.forEach((track, trackIndex) => {
			const cols = track.sections[sectionIndex]?.cols ?? [];
			const tuning = trackTuning(tab, track);
			const capo = trackCapo(tab, track);
			const tone = trackTone(tab, track);
			let local = 0;
			cols.forEach((col, colIndex) => {
				if (local >= span) return;
				if (opts.sectionIndex != null && opts.startCol && colIndex < opts.startCol) {
					local += col.d;
					return;
				}
				for (const note of col.n) {
					if (note.t?.includes("x")) continue;
					const freq = fretFreq(tuning, note.s, soundingFret(note.f, capo));
					let glide = freq;
					if (note.bTo !== void 0) glide = fretFreq(tuning, note.s, soundingFret(note.bTo, capo));
					else if (note.t?.includes("su")) glide = freq * 2 ** (2 / 12);
					else if (note.t?.includes("sd")) glide = freq * 2 ** (-2 / 12);
					const ev = {
						when16: local,
						dur16: col.d,
						whenSec: whenSec + local / rate,
						durSec: col.d / rate,
						trackIndex,
						sectionIndex,
						colIndex,
						freq,
						glide,
						palm: !!note.t?.includes("pm"),
						soft: !!note.t?.includes("h") || !!note.t?.includes("p"),
						vib: !!note.t?.includes("vib"),
						tone,
						stringIndex: note.s
					};
					if (!track.muted) events.push(ev);
					if (trackIndex === opts.trackIndex) view.push(ev);
				}
				local += col.d;
			});
		});
		whenSec += span / rate;
	}
	if (opts.sectionIndex != null && opts.startCol) {
		const origin = view[0]?.whenSec ?? 0;
		for (const ev of events) ev.whenSec -= origin;
		for (const ev of view) ev.whenSec -= origin;
	}
	return {
		events,
		view
	};
}
var TabPlayerEngine = class {
	ctx = null;
	master = null;
	timer = null;
	sources = [];
	playing = false;
	colIndex = 0;
	sectionIndex = 0;
	onTick = null;
	flatten(tab, trackIndex) {
		const track = tab.tracks[trackIndex];
		if (!track) return [];
		return track.sections.flatMap((s) => s.cols);
	}
	async resume() {
		this.ctx = ensureCtx(this.ctx);
		if (this.ctx.state === "suspended") await this.ctx.resume();
		if (!this.master) {
			this.master = this.ctx.createGain();
			this.master.gain.value = .85;
			this.master.connect(this.ctx.destination);
		}
	}
	stop() {
		this.playing = false;
		if (this.timer) window.cancelAnimationFrame(this.timer);
		this.timer = null;
		for (const src of this.sources) try {
			src.stop();
		} catch {}
		this.sources = [];
	}
	async play(tab, opts) {
		await this.resume();
		if (!this.ctx || !this.master) return;
		this.stop();
		this.playing = true;
		const program = scheduleSong(tab, opts);
		if (!program.view.length && !program.events.length) {
			this.playing = false;
			return;
		}
		const heard = program.events[0]?.tone;
		if (typeof globalThis !== "undefined") globalThis.__fretLastTone = heard;
		const ctx = this.ctx;
		const master = this.master;
		const origin = ctx.currentTime + .05;
		const live = /* @__PURE__ */ new Map();
		const arm = (ev) => {
			const seconds = ev.palm ? .18 : ev.tone === "distorted" ? .55 : ev.tone === "clean" ? .7 : .95;
			const velocity = ev.soft ? .35 : ev.palm ? .6 : 1;
			const samples = renderPluck({
				freq: ev.freq,
				sampleRate: ctx.sampleRate,
				seconds,
				tone: ev.tone,
				palm: ev.palm,
				velocity,
				seed: hashSeed(ev.freq, ev.tone, ev.colIndex + 1)
			});
			const buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
			buffer.copyToChannel(new Float32Array(samples), 0);
			const src = ctx.createBufferSource();
			src.buffer = buffer;
			const when = origin + Math.max(0, ev.whenSec);
			src.playbackRate.setValueAtTime(1, when);
			if (Math.abs(ev.glide - ev.freq) > .5) src.playbackRate.linearRampToValueAtTime(ev.glide / ev.freq, when + Math.max(.05, ev.durSec * .85));
			else if (ev.vib) {
				src.playbackRate.linearRampToValueAtTime(1.012, when + ev.durSec * .35);
				src.playbackRate.linearRampToValueAtTime(.99, when + ev.durSec * .7);
			}
			src.connect(master);
			const key = `${ev.trackIndex}:${ev.stringIndex}`;
			const prev = live.get(key);
			if (prev) try {
				prev.stop(when);
			} catch {}
			src.start(when);
			live.set(key, src);
			this.sources.push(src);
		};
		for (const ev of program.events) arm(ev);
		const total = program.view.reduce((max, ev) => Math.max(max, ev.whenSec + ev.durSec), 0);
		const follow = () => {
			if (!this.playing) return;
			const at = ctx.currentTime - origin;
			if (at >= total) {
				if (opts.loop) {
					this.play(tab, opts);
					return;
				}
				this.playing = false;
				const last = program.view[program.view.length - 1];
				this.onTick?.({
					colIndex: last ? last.colIndex + 1 : 0,
					sectionIndex: last?.sectionIndex ?? 0,
					trackIndex: opts.trackIndex,
					beat16: total
				});
				return;
			}
			let current = program.view[0];
			for (const ev of program.view) if (ev.whenSec <= at) current = ev;
			else break;
			if (current) {
				this.colIndex = current.colIndex;
				this.sectionIndex = current.sectionIndex;
				this.onTick?.({
					colIndex: current.colIndex,
					sectionIndex: current.sectionIndex,
					trackIndex: opts.trackIndex,
					beat16: at
				});
			}
			this.timer = window.requestAnimationFrame(follow);
		};
		follow();
	}
	click(accent = false) {
		if (!this.ctx || !this.master) return;
		const osc = this.ctx.createOscillator();
		const g = this.ctx.createGain();
		osc.frequency.value = accent ? 1400 : 900;
		osc.type = "square";
		const now = this.ctx.currentTime;
		g.gain.setValueAtTime(.08, now);
		g.gain.exponentialRampToValueAtTime(1e-4, now + .05);
		osc.connect(g);
		g.connect(this.master);
		osc.start(now);
		osc.stop(now + .06);
	}
};
async function toneBurst(freq, ms = 700) {
	const ctx = new AudioContext();
	const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * (ms / 1e3)), ctx.sampleRate);
	buffer.copyToChannel(new Float32Array(renderPluck({
		freq,
		sampleRate: ctx.sampleRate,
		seconds: ms / 1e3,
		tone: "acoustic",
		palm: false,
		velocity: .8
	})), 0);
	const src = ctx.createBufferSource();
	src.buffer = buffer;
	src.connect(ctx.destination);
	src.start();
	await new Promise((r) => setTimeout(r, ms));
	await ctx.close();
}
//#endregion
export { toneBurst as n, TabPlayerEngine as t };
