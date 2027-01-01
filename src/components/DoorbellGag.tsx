"use client";

import { useRef, useState } from "react";
import { BellRing } from "lucide-react";

/**
 * Interactive nod to Peter's attested line:
 * "L'effet spéciau de la sonnette : dring dring !"
 * Synthesizes a retro two-tone chime using Web Audio API (no external file).
 */
export function DoorbellGag() {
  const [rings, setRings] = useState(0);
  const [ringing, setRinging] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  const playChime = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const notes = [880, 698.46]; // Classic ding-dong (A5 -> F5)
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.22);
        gain.gain.setValueAtTime(0.001, now + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.22 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.22 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 0.48);
      });
    } catch {
      // Ignore if audio is blocked
    }
  };

  const handleRing = () => {
    playChime();
    setRings((r) => r + 1);
    setRinging(false);
    requestAnimationFrame(() => setRinging(true));
  };

  return (
    <div className="press-box p-4">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--ink)] pb-2">
        <span className="font-typewriter text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--red)]">
          Trucage studio · 1993
        </span>
        {rings > 0 && (
          <span className="font-typewriter text-[11px] font-bold text-[var(--ink-soft)]">
            ×{rings}
          </span>
        )}
      </div>

      <p className="mt-2.5 font-editorial text-sm italic text-[var(--ink)]">
        «&nbsp;L&apos;effet spéciau de la sonnette&nbsp;: dring dring&nbsp;!&nbsp;»
      </p>
      <p className="mt-0.5 font-typewriter text-[11px] text-[var(--ink-soft)]">
        — Peter (Dustin Hoffman)
      </p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleRing}
          className={`press-btn bg-[var(--yellow)] px-3.5 py-2 text-xs text-[var(--ink)] hover:bg-[var(--yellow-hover)] ${
            ringing ? "animate-wobble" : ""
          }`}
        >
          <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
          Dring dring&nbsp;!
        </button>
        {rings > 0 && (
          <span className="font-typewriter text-[11px] font-bold uppercase text-[var(--ink)]">
            {rings >= 4 ? "On arrive !" : "Ça sonne."}
          </span>
        )}
      </div>
    </div>
  );
}
