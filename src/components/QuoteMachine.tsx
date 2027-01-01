"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Shuffle } from "lucide-react";
import { CHARACTERS } from "@/data/film";
import { QUOTES, attributedSpeaker, type CharacterId } from "@/data/quotes";
import { CopyQuoteButton } from "./CopyQuoteButton";

type FilterKey = "all" | CharacterId;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "george", label: "George Abitbol" },
  { key: "welles", label: "Orson Welles" },
  { key: "jose", label: "José" },
  { key: "peter", label: "Peter" },
  { key: "carton", label: "Carton" },
  { key: "recitant", label: "Radio" },
];

export function QuoteMachine() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>(QUOTES[0].slug);

  const visibleQuotes = useMemo(() => {
    if (filter === "all") return QUOTES;
    return QUOTES.filter((q) => attributedSpeaker(q) === filter);
  }, [filter]);

  const activeQuote = useMemo(() => {
    return (
      visibleQuotes.find((q) => q.slug === selectedSlug) ??
      visibleQuotes[0] ??
      QUOTES[0]
    );
  }, [visibleQuotes, selectedSlug]);

  const pickRandom = useCallback(() => {
    const pool = visibleQuotes.length > 1 ? visibleQuotes : QUOTES;
    const candidates = pool.filter((q) => q.slug !== activeQuote.slug);
    const next =
      candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    setSelectedSlug(next.slug);
  }, [visibleQuotes, activeQuote.slug]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        pickRandom();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pickRandom]);

  const speakerId = attributedSpeaker(activeQuote);
  const speaker = speakerId ? CHARACTERS[speakerId] : null;
  const attribution = speaker
    ? speaker.actor
      ? `${speaker.name} (${speaker.actor})`
      : speaker.name
    : undefined;

  return (
    <section
      id="repliques"
      aria-labelledby="repliques-heading"
      className="scroll-mt-24 py-14"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
            Table de montage · {QUOTES.length} répliques attestées
          </p>
          <h2
            id="repliques-heading"
            className="mt-1 font-poster text-3xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-4xl"
          >
            Le juke-box du détournement
          </h2>
        </div>

        <button
          type="button"
          onClick={pickRandom}
          className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-4 py-2.5 text-sm font-bold text-[var(--cinema-ink)] transition-colors hover:bg-[var(--cinema-yellow-hover)]"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Une autre réplique{" "}
          <kbd className="ml-1 rounded bg-black/15 px-1.5 py-0.5 font-code text-[11px]">
            R
          </kbd>
        </button>
      </div>

      {/* Projection monitor */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[var(--cinema-border)] bg-[#09090d] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cinema-border)] bg-[#14141b] px-4 py-2 font-code text-[11px] uppercase tracking-[0.16em] text-[var(--cinema-paper-muted)]">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[var(--cinema-red)]"
              aria-hidden="true"
            />
            Bobine n°&nbsp;{String(activeQuote.n).padStart(2, "0")}
          </span>
          <span>31 déc. 1993 · VF doublage intégral</span>
        </div>

        <div className="crt-monitor px-6 py-10 sm:px-12 sm:py-14">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-editorial text-2xl leading-snug text-[var(--cinema-yellow)] sm:text-4xl">
              «&nbsp;{activeQuote.text}&nbsp;»
            </p>
            <footer className="mt-6 space-y-1 text-sm text-[var(--cinema-paper)]">
              {speaker && (
                <p className="font-semibold">
                  {speaker.name}
                  {speaker.actor ? (
                    <span className="font-normal text-[var(--cinema-paper-muted)]">
                      {" "}
                      — {speaker.actor}
                    </span>
                  ) : null}
                  {speaker.voice ? (
                    <span className="font-normal text-[var(--cinema-paper-muted)]">
                      {" "}
                      · voix de {speaker.voice}
                    </span>
                  ) : null}
                </p>
              )}
              <p className="font-code text-xs text-[var(--cinema-paper-muted)]">
                {activeQuote.scene}
              </p>
            </footer>
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <CopyQuoteButton text={activeQuote.text} attribution={attribution} />
            <Link
              href={`/repliques/${activeQuote.slug}`}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--cinema-border)] px-3.5 py-2 text-sm font-medium text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
            >
              Fiche réplique
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Character filters */}
      <div
        role="group"
        aria-label="Filtrer les répliques par personnage"
        className="mt-6 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key);
                const first =
                  f.key === "all"
                    ? QUOTES[0]
                    : QUOTES.find((q) => attributedSpeaker(q) === f.key);
                if (first) setSelectedSlug(first.slug);
              }}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "border-[var(--cinema-yellow)] bg-[var(--cinema-yellow)] text-[var(--cinema-ink)]"
                  : "border-[var(--cinema-border)] bg-[var(--cinema-surface)] text-[var(--cinema-paper-muted)] hover:border-[var(--cinema-paper-muted)] hover:text-[var(--cinema-paper)]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Clickable index of quotes */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleQuotes.map((q) => {
          const selected = q.slug === activeQuote.slug;
          const qSpeakerId = attributedSpeaker(q);
          const qSpeaker = qSpeakerId ? CHARACTERS[qSpeakerId] : null;
          return (
            <button
              key={q.slug}
              type="button"
              onClick={() => setSelectedSlug(q.slug)}
              className={`group flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                selected
                  ? "border-[var(--cinema-yellow)] bg-[#1c1a12]"
                  : "border-[var(--cinema-border)] bg-[var(--cinema-surface)] hover:border-[var(--cinema-paper-muted)]/60 hover:bg-[var(--cinema-surface-2)]"
              }`}
            >
              <span className="font-editorial text-sm leading-relaxed text-[var(--cinema-paper)]">
                «&nbsp;{q.text}&nbsp;»
              </span>
              <span className="mt-3 flex items-center justify-between gap-2 font-code text-[11px] text-[var(--cinema-paper-muted)]">
                <span>{qSpeaker?.name ?? "Film"}</span>
                <span className="text-[var(--cinema-yellow)]">
                  #{String(q.n).padStart(2, "0")}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
