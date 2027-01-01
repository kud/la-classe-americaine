"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CHARACTERS, WITNESSES } from "@/data/film";
import { QUOTES, attributedSpeaker, type CharacterId } from "@/data/quotes";

export function WitnessBoard() {
  const [selected, setSelected] = useState<CharacterId | "all">("all");

  const activeWitness = selected === "all" ? null : CHARACTERS[selected];
  const filteredQuotes =
    selected === "all"
      ? QUOTES
      : QUOTES.filter((q) => attributedSpeaker(q) === selected);

  return (
    <div className="space-y-6">
      {/* En-tête du mur d'enquête avec les vraies coupures photo de Dave, Peter & Steven */}
      <div className="grid gap-5 border-2 border-[var(--ink)] bg-[var(--paper-kraft)] p-5 shadow-[4px_4px_0_var(--ink)] md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
            Dossier n° 93-ABITBOL · Pièces à conviction
          </p>
          <h3 className="mt-1 font-poster text-2xl uppercase text-[var(--ink)] sm:text-3xl">
            Les témoins interrogés par Dave, Peter et Steven
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-soft)]">
            Cliquez sur un témoin pour filtrer ses déclarations attestées.
            Certains (comme Frankie ou Dino) préfèrent ne pas trop s&apos;étendre
            sans avocat.
          </p>

          {/* Filtres témoins */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected("all")}
              aria-pressed={selected === "all"}
              className={`cursor-pointer border-2 border-[var(--ink)] px-3 py-1.5 font-typewriter text-xs font-bold uppercase transition-colors ${
                selected === "all"
                  ? "bg-[var(--ink)] text-[var(--yellow)]"
                  : "bg-[var(--paper-card)] text-[var(--ink)] hover:bg-[var(--yellow)]"
              }`}
            >
              Tous ({QUOTES.length})
            </button>
            {WITNESSES.map((w) => {
              const count = QUOTES.filter(
                (q) => attributedSpeaker(q) === w.id,
              ).length;
              const isSelected = selected === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelected(w.id)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer border-2 border-[var(--ink)] px-3 py-1.5 font-typewriter text-xs font-bold uppercase transition-colors ${
                    isSelected
                      ? "bg-[var(--ink)] text-[var(--yellow)]"
                      : "bg-[var(--paper-card)] text-[var(--ink)] hover:bg-[var(--yellow)]"
                  }`}
                >
                  {w.name}
                  {count > 0 ? ` (${count})` : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* Coupures photo authentiques des enquêteurs */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="relative -rotate-2 border-2 border-[var(--ink)] bg-[var(--ink)] p-1 shadow-[3px_3px_0_var(--ink)]">
            <Image
              src="/deco_1.jpg"
              alt="Dave (Paul Newman) au téléphone et Hugues"
              width={104}
              height={138}
              unoptimized
              className="h-32 w-24 object-cover grayscale-[20%]"
            />
            <span className="mt-1 block bg-[var(--paper-card)] px-1 text-center font-typewriter text-[9px] font-bold uppercase text-[var(--ink)]">
              Dave au tél.
            </span>
          </div>
          <div className="relative rotate-2 border-2 border-[var(--ink)] bg-[var(--ink)] p-1 shadow-[3px_3px_0_var(--ink)]">
            <Image
              src="/deco_2.jpg"
              alt="Peter (Dustin Hoffman) et Steven (Robert Redford)"
              width={104}
              height={138}
              unoptimized
              className="h-32 w-24 object-cover grayscale-[20%]"
            />
            <span className="mt-1 block bg-[var(--paper-card)] px-1 text-center font-typewriter text-[9px] font-bold uppercase text-[var(--ink)]">
              Peter &amp; Steven
            </span>
          </div>
        </div>
      </div>

      {/* Fiche du témoin sélectionné */}
      {activeWitness && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[var(--ink)] bg-[var(--yellow)] px-5 py-3.5 shadow-[3px_3px_0_var(--ink)]">
          <div>
            <p className="font-poster text-xl uppercase text-[var(--ink)]">
              {activeWitness.name}
              {activeWitness.actor ? ` — ${activeWitness.actor}` : ""}
            </p>
            <p className="text-sm text-[var(--ink)]">
              {activeWitness.note}
              {activeWitness.voice ? ` · Voix VF : ${activeWitness.voice}.` : ""}
            </p>
          </div>
          <span className="rubber-stamp bg-[var(--paper-card)] text-xs">
            Témoin n° {WITNESSES.findIndex((w) => w.id === activeWitness.id) + 1}
          </span>
        </div>
      )}

      {/* Fiches punaisées */}
      {filteredQuotes.length === 0 && activeWitness ? (
        <div className="press-box p-8 text-center">
          <p className="font-typewriter text-base font-bold text-[var(--ink)]">
            {activeWitness.silence}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Aucune réplique attestée de ce témoin n&apos;est encore consignée
            dans les archives du journal.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredQuotes.map((q, idx) => {
            const spId = attributedSpeaker(q);
            const sp = spId ? CHARACTERS[spId] : null;
            const tilt =
              idx % 3 === 0
                ? "hover:-rotate-1"
                : idx % 3 === 1
                  ? "hover:rotate-1"
                  : "hover:-rotate-0.5";
            return (
              <Link
                key={q.slug}
                href={`/repliques/${q.slug}`}
                className={`press-box group relative flex flex-col justify-between p-4 transition-transform ${tilt} hover:-translate-y-1`}
              >
                {/* Punaise rouge */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2 right-4 h-3.5 w-3.5 rounded-full border-2 border-[var(--ink)] bg-[var(--red)]"
                />

                <div>
                  <div className="flex items-center justify-between gap-2 font-typewriter text-[11px] font-bold uppercase text-[var(--ink-soft)]">
                    <span>Pièce #{String(q.n).padStart(2, "0")}</span>
                    <span className="text-[var(--red)] group-hover:underline">
                      Lire →
                    </span>
                  </div>
                  <p className="mt-2.5 font-editorial text-lg font-bold leading-snug text-[var(--ink)]">
                    «&nbsp;{q.text}&nbsp;»
                  </p>
                </div>

                <div className="mt-4 border-t border-dashed border-[var(--ink)]/50 pt-2.5 font-typewriter text-[11px] text-[var(--ink-soft)]">
                  <span className="font-bold text-[var(--ink)]">
                    {sp ? sp.name : "Anonyme"}
                  </span>
                  {sp?.actor ? ` (${sp.actor})` : ""}
                  <span className="block truncate">{q.scene}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
