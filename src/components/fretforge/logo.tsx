import { useMemo, useState } from "react";

const STRINGS = ["E", "A", "D", "G", "B", "e"] as const;
const VIEW_W = 360;
const VIEW_H = 220;

const LOGO = { x: 128, y: 72, w: 104, h: 28 };

function behindLogo(x: number, y: number) {
  return x >= LOGO.x && x <= LOGO.x + LOGO.w && y >= LOGO.y && y <= LOGO.y + LOGO.h;
}

function keepOut(x: number, y: number) {
  if (!behindLogo(x, y)) return { x, y };
  const left = x - LOGO.x;
  const right = LOGO.x + LOGO.w - x;
  const top = y - LOGO.y;
  const bottom = LOGO.y + LOGO.h - y;
  const edge = Math.min(left, right, top, bottom);
  if (edge === left) return { x: LOGO.x - 2, y };
  if (edge === right) return { x: LOGO.x + LOGO.w + 2, y };
  if (edge === top) return { x, y: LOGO.y - 2 };
  return { x, y: LOGO.y + LOGO.h + 2 };
}

function push(x: number, y: number, mx: number | null, my: number | null, strength = 36, radius = 64) {
  if (mx == null || my == null) return { x, y };
  const dx = x - mx;
  const dy = y - my;
  const dist = Math.hypot(dx, dy) || 0.001;
  if (dist > radius) return { x, y };
  const f = ((radius - dist) / radius) ** 2 * strength;
  return { x: x + (dx / dist) * f, y: y + (dy / dist) * f };
}

export function FretMark({ className }: { className?: string }) {
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const dashes = useMemo(() => {
    const out: Array<{ x: number; y: number; id: string }> = [];
    STRINGS.forEach((_, row) => {
      const y = 28 + row * 28;
      for (let i = 0; i < 28; i++) {
        out.push({ x: 56 + i * 10.4, y, id: `${row}-${i}` });
      }
    });
    return out;
  }, []);

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - box.left) / box.width) * VIEW_W,
      y: ((e.clientY - box.top) / box.height) * VIEW_H,
    });
  }

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={className}
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={() => setMouse(null)}
      onPointerDown={onMove}
    >
      <rect width={VIEW_W} height={VIEW_H} fill="#000" />
      {STRINGS.map((name, i) => {
        const y = 28 + i * 28;
        const letter = push(18, y + 5, mouse?.x ?? null, mouse?.y ?? null, 42, 70);
        const bar = push(36, y + 5, mouse?.x ?? null, mouse?.y ?? null, 38, 70);
        return (
          <g key={name}>
            <text
              x={letter.x}
              y={letter.y}
              fill="#fff"
              fontSize="16"
              fontFamily="IBM Plex Mono, ui-monospace, monospace"
            >
              {name}
            </text>
            <text
              x={bar.x}
              y={bar.y}
              fill="#fff"
              fontSize="16"
              fontFamily="IBM Plex Mono, ui-monospace, monospace"
            >
              |
            </text>
          </g>
        );
      })}
      {dashes.map((dot) => {
        if (behindLogo(dot.x, dot.y)) return null;
        const raw = push(dot.x, dot.y, mouse?.x ?? null, mouse?.y ?? null, 30, 58);
        const p = keepOut(raw.x, raw.y);
        return <rect key={dot.id} x={p.x} y={p.y - 0.7} width="6" height="1.4" fill="#fff" />;
      })}
      <rect x="128" y="72" width="104" height="28" fill="#000" />
      <text
        x="180"
        y="94"
        textAnchor="middle"
        fill="#fff"
        fontSize="26"
        fontFamily="IBM Plex Sans, Helvetica, sans-serif"
        fontWeight="500"
        letterSpacing="0.04em"
      >
        fret
        <tspan baselineShift="super" fontSize="14">
          2
        </tspan>
      </text>
    </svg>
  );
}

export function FretWordmark({ className }: { className?: string }) {
  return (
    <span className={className} style={{ fontFamily: "IBM Plex Sans, Helvetica, sans-serif", fontWeight: 500, letterSpacing: "0.04em" }}>
      fret<sup className="text-[0.55em]">2</sup>
    </span>
  );
}

export function FretForgeMark({ className }: { className?: string }) {
  return <FretMark className={className} />;
}
