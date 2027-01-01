"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import { CHARACTERS } from "@/data/film";
import { QUOTES, attributedSpeaker } from "@/data/quotes";
import { CopyQuoteButton } from "./CopyQuoteButton";

export function QuoteMachine() {
  const [index, setIndex] = useState(0);
  const [pulls, setPulls] = useState(1);

  const quote = QUOTES[index];
  const speakerId = attributedSpeaker(quote);
  const speaker = speakerId ? CHARACTERS[speakerId] : null;

  const pickRandom = () => {
    if (QUOTES.length <= 1) return;
    let next = index;
    while (next === index) {
      next = Math.floor(Math.random() * QUOTES.length);
    }
    setIndex(next);
    setPulls((p) => p + 1);
  };

  const step = (delta: number) => {
    setIndex((i) => (i + delta + QUOTES.length) % QUOTES.length);
    setPulls((p) => p + 1);
  };

  const attribution = speaker
    ? speaker.actor
      ? `${speaker.name} (${speaker.actor})`
      : speaker.name
    : undefined;

  return (
    <div className="press-box relative overflow-hidden">
      {/* En-tête de feuille de doublage 1993 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 font-typewriter text-xs uppercase tracking-[0.14em] text-[var(--paper)] sm:px-6">
        <span className="font-bold text-[var(--yellow)]">
          Feuille de doublage · Bobine n°&nbsp;
          {String(quote.n).padStart(2, "0")}/19
        </span>
        <span>
          {pulls === 1
            ? "1re prise · Studio VF 1993"
            : `${pulls} répliques tirées · Ça commence à faire classe`}
        </span>
      </div>

      {/* Corps script avec marge rouge façon scénario tapé */}
      <div className="relative bg-[var(--paper-card)] px-5 py-8 sm:px-10 sm:py-10">
        <div
          className="pointer-events-none absolute inset-y-0 left-5 hidden w-[2px] bg-[var(--red)]/25 sm:block"
          aria-hidden="true"
        />

        <div className="sm:pl-6">
          <p className="font-typewriter text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ink-soft)]">
            Scène : {quote.scene}
          </p>

          <blockquote className="mt-4">
            <p className="font-editorial text-2xl font-bold leading-snug text-[var(--ink)] sm:text-4xl">
              «&nbsp;{quote.text}&nbsp;»
            </p>
            <footer className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-typewriter text-xs text-[var(--ink-soft)]">
              {speaker && (
                <>
                  <span className="border border-[var(--ink)] bg-[var(--yellow)] px-2 py-0.5 font-bold uppercase text-[var(--ink)]">
                    {speaker.name}
                  </span>
                  {speaker.actor && <span>Image&nbsp;: {speaker.actor}</span>}
                  {speaker.voice && <span>· Voix VF&nbsp;: {speaker.voice}</span>}
                </>
              )}
            </footer>
          </blockquote>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={pickRandom}
              className="press-btn bg-[var(--yellow)] px-4 py-2 text-xs text-[var(--ink)] hover:bg-[var(--yellow-hover)]"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Autre réplique
            </button>

            <div className="inline-flex">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Réplique précédente"
                className="press-btn bg-[var(--paper)] px-2.5 py-2 text-xs text-[var(--ink)] hover:bg-[var(--paper-kraft)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Réplique suivante"
                className="press-btn -ml-[2px] bg-[var(--paper)] px-2.5 py-2 text-xs text-[var(--ink)] hover:bg-[var(--paper-kraft)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <CopyQuoteButton text={quote.text} attribution={attribution} />

            <Link
              href={`/repliques/${quote.slug}`}
              className="ml-auto inline-flex items-center gap-1 font-typewriter text-xs font-bold uppercase underline underline-offset-4 hover:text-[var(--red)]"
            >
              Permalien
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t-2 border-[var(--ink)] bg-[var(--paper-kraft)] px-4 py-2 font-typewriter text-[11px] text-[var(--ink-soft)] sm:px-6">
        Réplique attestée ({quote.source})
      </div>
    </div>
  );
}
