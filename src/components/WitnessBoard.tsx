"use client";

import Link from "next/link";
import { useState } from "react";
import { WITNESSES } from "@/data/film";
import { QUOTES, attributedSpeaker, type CharacterId } from "@/data/quotes";

export function WitnessBoard() {
  const [activeId, setActiveId] = useState<CharacterId>("george");
  const active = WITNESSES.find((w) => w.id === activeId) ?? WITNESSES[0];
  const witnessQuotes = QUOTES.filter((q) => attributedSpeaker(q) === active.id);

  return (
    <section aria-labelledby="temoins-heading" className="py-12 border-t border-[var(--cinema-border)]">
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        L&apos;enquête · 9 témoins interrogés
      </p>
      <h2
        id="temoins-heading"
        className="mt-1 font-poster text-3xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-4xl"
      >
        Les visages du détournement
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--cinema-paper-muted)]">
        Des monstres sacrés de la Warner Bros. arrachés à une cinquantaine de
        classiques et redoublés avec le plus grand sérieux par les voix
        françaises historiques.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {WITNESSES.map((w) => {
          const isSelected = w.id === active.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveId(w.id)}
              aria-pressed={isSelected}
              className={`rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-[var(--cinema-yellow)] bg-[#1c1a12]"
                  : "border-[var(--cinema-border)] bg-[var(--cinema-surface)] hover:border-[var(--cinema-paper-muted)]/60"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-poster text-lg uppercase tracking-wide text-[var(--cinema-paper)]">
                  {w.name}
                </h3>
                {w.actor && (
                  <span className="font-code text-[11px] text-[var(--cinema-yellow)]">
                    {w.actor}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[var(--cinema-paper-muted)]">
                {w.note}
              </p>
              {w.voice && (
                <p className="mt-2 font-code text-[11px] text-[var(--cinema-paper-muted)]/80">
                  Voix VF : {w.voice}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Active witness testimony drawer */}
      <div className="mt-4 rounded-lg border border-[var(--cinema-border)] bg-[#121218] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
            Déposition — {active.name}
            {active.actor ? ` (${active.actor})` : ""}
          </p>
          {active.voice && (
            <span className="font-code text-xs text-[var(--cinema-paper-muted)]">
              Doublé par {active.voice}
            </span>
          )}
        </div>

        {witnessQuotes.length > 0 ? (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {witnessQuotes.slice(0, 4).map((q) => (
              <li key={q.slug}>
                <Link
                  href={`/repliques/${q.slug}`}
                  className="block rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-3.5 py-2.5 font-editorial text-sm text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
                >
                  «&nbsp;{q.text}&nbsp;»
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 font-editorial text-base italic text-[var(--cinema-paper-muted)]">
            {active.silence}
          </p>
        )}
      </div>
    </section>
  );
}
