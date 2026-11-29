import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AppShell } from "@/components/fretforge/app-shell";
import { TabStaff } from "@/components/fretforge/tab-staff";
import { blankTab } from "@/lib/fretforge/blank";
import { saveUserTab } from "@/lib/fretforge/storage";
import type { SongTab, TabCol } from "@/lib/fretforge/types";

export const Route = createFileRoute("/video")({ component: VideoPage });

type Point = { x: number; y: number };

function VideoPage() {
  const navigate = useNavigate();
  const video = useRef<HTMLVideoElement>(null);
  const [clicks, setClicks] = useState<Point[]>([]);
  const [tab, setTab] = useState<SongTab>(() => blankTab({ title: "Video guess", artist: "My take", source: "user" }));
  const [status, setStatus] = useState("Click the nut, the 12th fret, then the two outer strings.");

  function onVidClick(e: React.MouseEvent<HTMLVideoElement>) {
    const el = video.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pt = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    const next = [...clicks, pt].slice(0, 4);
    setClicks(next);
    if (next.length < 4) {
      setStatus(["Nut", "12th fret", "Outer string one", "Outer string two"][next.length] + " next.");
      return;
    }
    const [nut, twelfth, s0, s5] = next;
    const neckLen = Math.hypot(twelfth!.x - nut!.x, twelfth!.y - nut!.y) || 1;
    const stringSpan = Math.hypot(s5!.x - s0!.x, s5!.y - s0!.y) || 1;
    const guessX = (nut!.x + twelfth!.x) / 2;
    const guessY = (s0!.y + s5!.y) / 2;
    const along = Math.max(0, Math.min(1, Math.hypot(guessX - nut!.x, guessY - nut!.y) / neckLen));
    const across = Math.max(0, Math.min(1, Math.hypot(guessX - s0!.x, guessY - s0!.y) / stringSpan));
    const fret = Math.round(along * 12);
    const stringIdx = Math.round(across * 5);
    const cols: TabCol[] = [{ d: 4, n: [{ s: stringIdx, f: fret }] }];
    const nextTab = blankTab({
      title: "Video guess",
      artist: "My take",
      source: "user",
      tracks: [{ id: "gtr", name: "Guitar", instrument: "guitar6", sections: [{ name: "Motion guess", cols }] }],
    });
    setTab(nextTab);
    setStatus(`Guess: string ${stringIdx + 1}, fret ${fret}. Not a hand-tracking model.`);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-4xl">Video</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Upload a clip. Click the nut, the 12th fret, and the two outer strings. Frets are estimated from motion inside that neck and labeled a guess.
        </p>
        <input
          type="file"
          accept="video/*"
          className="mt-6 block text-sm"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file || !video.current) return;
            video.current.src = URL.createObjectURL(file);
            setClicks([]);
            setStatus("Click the nut, the 12th fret, then the two outer strings.");
          }}
        />
        <video ref={video} controls className="mt-4 max-h-80 w-full rounded-sm border border-border bg-black" onClick={onVidClick} />
        <p className="mt-3 text-sm text-muted">{status}</p>
        <div className="mt-6">
          <TabStaff tab={tab} />
        </div>
        <button
          type="button"
          className="mt-4 h-11 rounded-md bg-amber px-4 text-sm text-bg"
          onClick={() => {
            saveUserTab(tab);
            void navigate({ to: "/workshop", search: { id: tab.id } });
          }}
        >
          Correct in workshop
        </button>
      </div>
    </AppShell>
  );
}
