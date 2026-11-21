export type TunerFace = "dial" | "digital" | "classical" | "strobe" | "pedal" | "clip" | "vu" | "ring" | "lights" | "fork";

export const TUNER_FACES: { id: TunerFace; label: string }[] = [
  { id: "dial", label: "Dial" },
  { id: "digital", label: "Digital" },
  { id: "classical", label: "Classical" },
  { id: "strobe", label: "Strobe" },
  { id: "pedal", label: "Pedal" },
  { id: "clip", label: "Clip-on" },
  { id: "vu", label: "VU" },
  { id: "ring", label: "Ring" },
  { id: "lights", label: "Lights" },
  { id: "fork", label: "Fork" },
];

type Reading = { name: string; octave: number; cents: number } | null;

function toneClass(inTune: boolean, cents: number) {
  if (!Number.isFinite(cents)) return "text-subtle";
  if (inTune) return "text-in-tune";
  return cents < 0 ? "text-flat" : "text-sharp";
}

export function TunerMeter({
  face,
  reading,
  hz,
  inTune,
}: {
  face: TunerFace;
  reading: Reading;
  hz: number | null;
  inTune: boolean;
}) {
  const cents = reading?.cents ?? 0;
  const needle = Math.max(-50, Math.min(50, cents));
  const label = reading ? `${reading.name}${reading.octave}` : "—";
  const status = reading ? (inTune ? "In tune" : cents < 0 ? "Flat" : "Sharp") : "Play a string";

  if (face === "digital") {
    return (
      <div className="rounded-sm border border-border bg-black px-4 py-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Note</div>
        <div className={`mt-1 font-mono text-6xl leading-none ${toneClass(inTune, cents)}`}>{label}</div>
        <div className="mt-4 font-mono text-2xl tabular-nums text-fg">
          {reading ? `${cents >= 0 ? "+" : ""}${cents.toFixed(0)}` : "+00"}
          <span className="ml-2 text-sm text-muted">cents</span>
        </div>
        <div className="mt-1 font-mono text-sm text-muted">{hz ? `${hz.toFixed(1)} Hz` : "0.0 Hz"}</div>
        <div className="mt-5 flex h-6 overflow-hidden rounded-sm border border-border">
          {Array.from({ length: 21 }, (_, i) => {
            const v = (i - 10) * 5;
            const lit = reading !== null && Math.abs(v) <= Math.abs(needle) && Math.sign(v) === Math.sign(needle || 1);
            const center = i === 10;
            return (
              <span
                key={i}
                className="h-full flex-1 border-r border-black last:border-r-0"
                style={{
                  background: center
                    ? inTune
                      ? "var(--ff-in-tune)"
                      : "var(--ff-amber)"
                    : lit
                      ? v < 0
                        ? "var(--ff-flat)"
                        : "var(--ff-sharp)"
                      : "#161616",
                }}
              />
            );
          })}
        </div>
        <div className={`mt-3 font-mono text-xs uppercase ${toneClass(inTune, cents)}`}>{status}</div>
      </div>
    );
  }

  if (face === "classical") {
    const ticks = [-40, -20, 0, 20, 40];
    return (
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 280 150" className="w-full max-w-md">
          <path d="M20 130 A120 120 0 0 1 260 130" fill="none" stroke="var(--ff-border)" strokeWidth="10" />
          <path d="M20 130 A120 120 0 0 1 260 130" fill="none" stroke="var(--ff-wood)" strokeWidth="2" />
          {ticks.map((t) => {
            const a = ((t + 50) / 100) * Math.PI;
            const x1 = 140 - Math.cos(a) * 108;
            const y1 = 130 - Math.sin(a) * 108;
            const x2 = 140 - Math.cos(a) * 122;
            const y2 = 130 - Math.sin(a) * 122;
            return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ff-silver)" strokeWidth={t === 0 ? 3 : 1.5} />;
          })}
          <line
            x1="140"
            y1="130"
            x2={140 - Math.cos(((needle + 50) / 100) * Math.PI) * 100}
            y2={130 - Math.sin(((needle + 50) / 100) * Math.PI) * 100}
            stroke={inTune ? "var(--ff-in-tune)" : "var(--ff-amber)"}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="140" cy="130" r="7" fill="var(--ff-amber)" />
        </svg>
        <div className="font-display text-5xl">{label}</div>
        <div className={`mt-1 text-sm ${toneClass(inTune, cents)}`}>{status}</div>
        <div className="font-mono text-xs text-muted">{hz ? `${hz.toFixed(1)} Hz` : ""}</div>
      </div>
    );
  }

  if (face === "strobe") {
    const offset = (needle / 50) * 24;
    return (
      <div className="rounded-sm border border-border bg-black p-4">
        <div className="font-display text-center text-4xl">{label}</div>
        <div className="mt-4 overflow-hidden rounded-sm border border-border">
          {Array.from({ length: 5 }, (_, row) => (
            <div key={row} className="flex h-6">
              {Array.from({ length: 16 }, (_, i) => {
                const on = (i + row) % 2 === 0;
                return (
                  <span
                    key={i}
                    className="h-full flex-1"
                    style={{
                      background: on ? "var(--ff-amber)" : "#111",
                      transform: `translateX(${offset}px)`,
                      opacity: inTune ? 1 : 0.7,
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className={`mt-3 text-center font-mono text-xs uppercase ${toneClass(inTune, cents)}`}>
          {inTune ? "Locked" : status}
        </div>
      </div>
    );
  }

  if (face === "pedal") {
    return (
      <div className="mx-auto max-w-xs rounded-md border-2 border-border bg-[#12100c] p-4 shadow-panel">
        <div className="rounded-sm bg-[#0b1a12] px-3 py-4 text-center font-mono text-[#7CFF9A]">
          <div className="text-[11px] tracking-[0.25em]">CHROMATIC</div>
          <div className="mt-1 text-6xl leading-none">{label}</div>
          <div className="mt-2 text-lg tabular-nums">
            {reading ? `${cents >= 0 ? ">" : "<"} ${Math.abs(cents).toFixed(0)}` : "--"}
          </div>
        </div>
        <div className="mt-3 flex justify-center gap-1">
          {[-20, -10, 0, 10, 20].map((t) => (
            <span
              key={t}
              className="size-3 rounded-full"
              style={{
                background:
                  reading && Math.abs(cents - t) < 8
                    ? t === 0
                      ? "var(--ff-in-tune)"
                      : "var(--ff-amber)"
                    : "#2a2a2a",
              }}
            />
          ))}
        </div>
        <div className="mt-3 text-center font-mono text-[11px] uppercase text-subtle">{status}</div>
      </div>
    );
  }

  if (face === "clip") {
    const bar = Math.abs(needle);
    return (
      <div className="mx-auto flex max-w-sm flex-col items-center">
        <div className="h-6 w-10 rounded-t-sm bg-[#2a2a2a]" />
        <div className="w-full rounded-md border border-border bg-[#1a1a1a] p-5 text-center">
          <div className="font-display text-5xl text-amber">{label}</div>
          <div className="mt-3 relative h-2 overflow-hidden rounded-full bg-black">
            <div
              className="absolute top-0 h-full bg-amber"
              style={{
                left: needle < 0 ? `${50 - bar}%` : "50%",
                width: `${bar}%`,
              }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-subtle">
            <span>b</span>
            <span>0</span>
            <span>#</span>
          </div>
          <div className={`mt-2 text-xs ${toneClass(inTune, cents)}`}>{status}</div>
        </div>
      </div>
    );
  }

  if (face === "vu") {
    const angle = needle * 1.2;
    return (
      <div className="mx-auto max-w-md rounded-md border border-border bg-[#c9b896] p-4 text-[#1a1208]">
        <svg viewBox="0 0 260 120" className="w-full">
          <path d="M20 100 A110 110 0 0 1 240 100" fill="none" stroke="#1a1208" strokeWidth="2" />
          <text x="30" y="108" fontSize="10">
            FLAT
          </text>
          <text x="118" y="28" fontSize="11">
            0
          </text>
          <text x="205" y="108" fontSize="10">
            SHARP
          </text>
          <line
            x1="130"
            y1="100"
            x2={130 + Math.sin((angle * Math.PI) / 180) * 90}
            y2={100 - Math.cos((angle * Math.PI) / 180) * 90}
            stroke="#8B1A1A"
            strokeWidth="2"
          />
          <circle cx="130" cy="100" r="5" fill="#1a1208" />
        </svg>
        <div className="text-center font-display text-3xl">{label}</div>
      </div>
    );
  }

  if (face === "ring") {
    const dash = 2 * Math.PI * 52;
    const offset = dash - ((needle + 50) / 100) * dash;
    return (
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 140 140" className="size-48">
          <circle cx="70" cy="70" r="52" fill="none" stroke="var(--ff-border)" strokeWidth="10" />
          <circle
            cx="70"
            cy="70"
            r="52"
            fill="none"
            stroke={inTune ? "var(--ff-in-tune)" : "var(--ff-amber)"}
            strokeWidth="10"
            strokeDasharray={dash}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 70 70)"
          />
          <text x="70" y="76" textAnchor="middle" fill="var(--ff-fg)" fontSize="28" fontFamily="IBM Plex Mono, monospace">
            {label}
          </text>
        </svg>
        <div className={`text-sm ${toneClass(inTune, cents)}`}>{status}</div>
      </div>
    );
  }

  if (face === "lights") {
    return (
      <div className="flex flex-col items-center gap-5 py-4">
        <div className="font-display text-5xl">{label}</div>
        <div className="flex items-end gap-6">
          {[
            { id: "flat", on: !!reading && !inTune && cents < 0, color: "var(--ff-flat)", name: "b" },
            { id: "ok", on: inTune, color: "var(--ff-in-tune)", name: "0" },
            { id: "sharp", on: !!reading && !inTune && cents > 0, color: "var(--ff-sharp)", name: "#" },
          ].map((l) => (
            <div key={l.id} className="flex flex-col items-center gap-2">
              <span
                className="size-14 rounded-full border border-border"
                style={{ background: l.on ? l.color : "#1a1a1a", boxShadow: l.on ? `0 0 18px ${l.color}` : "none" }}
              />
              <span className="font-mono text-xs text-subtle">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (face === "fork") {
    const wobble = reading ? Math.min(12, Math.abs(cents) / 3) : 0;
    return (
      <div className="flex flex-col items-center py-2">
        <svg viewBox="0 0 160 160" className="h-40">
          <g style={{ transformOrigin: "80px 130px", transform: `rotate(${needle * 0.15}deg)` }}>
            <rect x="74" y="70" width="12" height="70" fill="var(--ff-silver)" rx="2" />
            <rect x="48" y="28" width="10" height="55" fill="var(--ff-silver)" rx="2" transform={`translate(${-wobble} 0)`} />
            <rect x="102" y="28" width="10" height="55" fill="var(--ff-silver)" rx="2" transform={`translate(${wobble} 0)`} />
            <path d="M48 80 H112 V92 H48 Z" fill="var(--ff-silver)" />
          </g>
        </svg>
        <div className="font-display text-4xl">{label}</div>
        <div className={`text-sm ${toneClass(inTune, cents)}`}>{status}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center">
      <div className="font-display text-5xl leading-none">{label}</div>
      <div className={`mt-1 text-sm ${toneClass(inTune, cents)}`}>{status}</div>
      <div className="relative mt-3 h-36 w-full">
        <div className="absolute inset-x-8 bottom-3 h-px bg-border" />
        {[-40, -20, 0, 20, 40].map((t) => (
          <span
            key={t}
            className="absolute bottom-3 w-px bg-silver"
            style={{ left: `${50 + t}%`, height: t === 0 ? 18 : 10 }}
          />
        ))}
        <div
          className="absolute bottom-3 left-1/2 h-32 w-0.5 origin-bottom bg-amber transition-transform duration-150"
          style={{ transform: `translateX(-50%) rotate(${needle * 1.15}deg)` }}
        />
        <div className="absolute bottom-3 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-amber" />
      </div>
    </div>
  );
}
