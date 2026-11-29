import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TunerMeter, TUNER_FACES, type TunerFace } from "@/components/fretforge/tuner-faces";
import { TabPlayerEngine, toneBurst } from "@/lib/fretforge/audio";
import { noteFromFreq, nearestString, TUNINGS, noteFreq } from "@/lib/fretforge/music";
import { detectPitch } from "@/lib/fretforge/pitch";
import { isFaceFree, loadPlan } from "@/lib/fretforge/plan";

export const Route = createFileRoute("/tuner")({ component: TunerPage });

function TunerPage() {
  const navigate = useNavigate();
  const [live, setLive] = useState(false);
  const [err, setErr] = useState("");
  const [hz, setHz] = useState<number | null>(null);
  const [tuningName, setTuningName] = useState("Standard");
  const [chromatic, setChromatic] = useState(false);
  const [face, setFace] = useState<TunerFace>("dial");
  const [plan, setPlan] = useState<"free" | "premium">("free");
  const [metroOn, setMetroOn] = useState(false);
  const [bpm, setBpm] = useState(100);
  const [beat, setBeat] = useState(0);
  const raf = useRef(0);
  const streamRef = useRef<MediaStream | null>(null);
  const metro = useRef(new TabPlayerEngine());
  const metroTimer = useRef<number | null>(null);

  useEffect(() => {
    setPlan(loadPlan());
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(raf.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (metroTimer.current) window.clearInterval(metroTimer.current);
      metro.current.stop();
    };
  }, []);

  async function start() {
    setErr("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
      streamRef.current = stream;
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      setLive(true);
      const loop = () => {
        analyser.getFloatTimeDomainData(buf);
        const pitch = detectPitch(buf, ctx.sampleRate);
        setHz(pitch);
        raf.current = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      setErr("Microphone permission is required for the tuner.");
    }
  }

  function stop() {
    cancelAnimationFrame(raf.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setLive(false);
    setHz(null);
  }

  useEffect(() => {
    if (!metroOn) {
      if (metroTimer.current) window.clearInterval(metroTimer.current);
      metroTimer.current = null;
      return;
    }
    void metro.current.resume();
    const tick = () => {
      setBeat((b) => {
        const next = (b + 1) % 4;
        metro.current.click(next === 0);
        return next;
      });
    };
    tick();
    metroTimer.current = window.setInterval(tick, (60 / bpm) * 1000);
    return () => {
      if (metroTimer.current) window.clearInterval(metroTimer.current);
    };
  }, [metroOn, bpm]);

  const strings = TUNINGS[tuningName] ?? TUNINGS.Standard!;
  const reading = hz
    ? chromatic
      ? noteFromFreq(hz)
      : nearestString(hz, strings)
    : null;
  const inTune = reading !== null && Math.abs(reading.cents) < 8;

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-5xl">Tuner</h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {TUNER_FACES.map((f) => {
            const locked = plan !== "premium" && !isFaceFree(f.id);
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  if (locked) {
                    void navigate({ to: "/upgrade" });
                    return;
                  }
                  setFace(f.id);
                }}
                className={
                  face === f.id
                    ? "inline-flex items-center gap-1 rounded-sm bg-amber px-3 py-2 text-sm text-bg"
                    : "inline-flex items-center gap-1 rounded-sm border border-border px-3 py-2 text-sm text-muted"
                }
              >
                {f.label}
                {locked ? <Lock className="size-3" /> : null}
              </button>
            );
          })}
        </div>
        {plan !== "premium" ? (
          <p className="mt-3 text-sm text-muted">
            Dial, Digital, Classical. The rest sit on{" "}
            <Link to="/upgrade" className="text-amber">
              Booth
            </Link>
            .
          </p>
        ) : null}

        <div className="mt-4 wood-panel rounded-xl p-6">
          <TunerMeter face={face} reading={reading} hz={hz} inTune={inTune} />
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {!live ? (
              <button type="button" onClick={() => void start()} className="h-12 rounded-md bg-amber px-6 font-display text-lg uppercase text-bg">
                Start
              </button>
            ) : (
              <button type="button" onClick={stop} className="h-12 rounded-md border border-border px-6 text-sm">
                Stop
              </button>
            )}
          </div>
          {err ? <p className="mt-3 text-center text-sm text-crimson">{err}</p> : null}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <label className="text-xs text-subtle">
            Tuning
            <select
              value={tuningName}
              onChange={(e) => setTuningName(e.target.value)}
              className="mt-1 h-11 w-full rounded-md border border-border bg-surface px-3 text-sm"
            >
              {Object.keys(TUNINGS).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label className="flex items-end gap-2 text-sm text-muted">
            <input type="checkbox" checked={chromatic} onChange={(e) => setChromatic(e.target.checked)} />
            Chromatic
          </label>
        </div>

        {!chromatic ? (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {strings.map((note) => (
              <button
                key={note}
                type="button"
                onClick={() => void toneBurst(noteFreq(note))}
                className="h-14 rounded-md border border-border bg-surface font-mono text-sm"
              >
                {note}
              </button>
            ))}
          </div>
        ) : null}

        <section className="mt-10 rounded-xl border border-border bg-surface p-5">
          <h2 className="font-display text-2xl">Metronome</h2>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setMetroOn((v) => !v)}
              className="h-11 rounded-md bg-amber px-4 font-display text-bg"
            >
              {metroOn ? "Stop" : "Start"}
            </button>
            <label className="flex items-center gap-2 text-xs text-muted">
              BPM
              <input type="range" min={40} max={200} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
              <span className="tabular-nums text-fg">{bpm}</span>
            </label>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`size-3 rounded-full ${metroOn && beat === i ? "bg-amber" : "bg-fret"}`} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
