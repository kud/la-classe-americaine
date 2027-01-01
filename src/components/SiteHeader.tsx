"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "La Une" },
  { href: "/film", label: "Le flim (70 min)" },
  { href: "/docu", label: "Le docu" },
  { href: "/bonus", label: "Bonus · Derrick" },
  { href: "/download", label: "Télécharger" },
  { href: "/about", label: "Fiche & voix" },
];

const CYCLIMSE_REPLIES = [
  "Non. On vient littéralement de l'écrire en haut de la page.",
  "Toujours pas. Zéro vélo dans les 70 minutes.",
  "Ce n'est pas une opinion, c'est le carton d'ouverture.",
  "« Je préfère partir plutôt que d'entendre ça plutôt que d'être sourd. »",
];

export function SiteHeader() {
  const pathname = usePathname();
  const [cyclimseClicks, setCyclimseClicks] = useState(0);
  const [showStamp, setShowStamp] = useState(false);
  const [flimRefused, setFlimRefused] = useState(false);

  const handleCyclimse = () => {
    setCyclimseClicks((c) => c + 1);
    setShowStamp(true);
  };

  const handleFlimClick = () => {
    setFlimRefused(false);
    requestAnimationFrame(() => setFlimRefused(true));
  };

  const reply =
    CYCLIMSE_REPLIES[(Math.max(1, cyclimseClicks) - 1) % CYCLIMSE_REPLIES.length];

  return (
    <header className="relative z-30 border-b-2 border-[var(--ink)] bg-[var(--paper-card)]">
      <div className="canal-bars" aria-hidden="true" />
      {/* Carton d'ouverture Canal+ 1993 */}
      <div className="bg-[var(--ink)] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <p className="font-typewriter text-[11px] uppercase tracking-[0.12em] sm:text-xs">
            <span className="mr-1.5 inline-block bg-[var(--red)] px-1.5 py-0.5 font-bold text-white">
              ● REC
            </span>
            <strong className="text-[#ff7b7b]">ATTENTION&nbsp;!</strong> Ce flim
            n&apos;est pas un flim sur le cyclimse. Merci de votre compréhension.
          </p>
          <button
            type="button"
            onClick={handleCyclimse}
            className="cursor-pointer border border-white/60 bg-transparent px-2.5 py-0.5 font-typewriter text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:border-[var(--red)] hover:bg-[var(--red)]"
          >
            C&apos;est sur le cyclimse&nbsp;?
          </button>
        </div>
      </div>

      {/* Réponse tamponnée pince-sans-rire */}
      {showStamp && (
        <div className="border-b-2 border-[var(--ink)] bg-[var(--paper-kraft)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                key={cyclimseClicks}
                className="rubber-stamp animate-stamp bg-white text-lg"
              >
                NON&nbsp;!
              </span>
              <p className="font-typewriter text-xs font-bold text-[var(--ink)] sm:text-sm">
                {reply}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowStamp(false)}
              className="cursor-pointer border border-[var(--ink)] bg-white px-2.5 py-1 font-typewriter text-xs font-bold uppercase text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
            >
              Compris ✕
            </button>
          </div>
        </div>
      )}

      {/* Manchette magazine cinéma 1993 */}
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--paper-rule)] pb-2 font-typewriter text-[11px] uppercase tracking-[0.12em] text-[var(--ink-soft)]">
          <span>N° 1993 · Hors-série Cinéma</span>
          <span className="font-bold text-[var(--ink)]">
            Canal+ en clair · 31 décembre 1993 · 20 h 35
          </span>
          <span className="hidden sm:inline">Format : 1 flim (70 min)</span>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-3 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link
              href="/"
              className="font-poster text-4xl uppercase leading-none text-[var(--ink)] transition-colors hover:text-[var(--red)] sm:text-5xl md:text-6xl"
            >
              La Classe américaine
            </Link>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 font-typewriter text-xs uppercase tracking-[0.14em] text-[var(--ink-soft)] md:justify-start">
              <span>Le Grand Détournement</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleFlimClick}
                title="Essayer de corriger l'orthographe"
                className={`cursor-pointer border-b border-dashed border-[var(--ink)] font-bold text-[var(--ink)] hover:text-[var(--red)] ${
                  flimRefused ? "animate-wobble text-[var(--red)]" : ""
                }`}
              >
                Un flim de Hazanavicius &amp; Mézerette
              </button>
              {flimRefused && (
                <span className="bg-[var(--red)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  Non, on dit bien FLIM.
                </span>
              )}
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 text-right font-typewriter text-[11px] leading-tight">
              <div className="font-bold uppercase text-[var(--yellow)]">
                Météo Pom Pom Galli
              </div>
              <div className="text-[var(--ink-soft)]">
                Mer d&apos;huile · Grande classe
              </div>
            </div>
          </div>
        </div>

        <div className="double-rule" />

        {/* Rubriques du magazine */}
        <nav
          aria-label="Rubriques du journal"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 md:justify-between"
        >
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border px-3 py-1.5 font-typewriter text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                      : "border-transparent bg-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--paper)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#test-classe"
            className="hidden border border-[var(--red)] bg-[var(--red)] px-3 py-1.5 font-typewriter text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[var(--red-dark)] lg:inline-flex"
          >
            ★ Contrôle de classe
          </Link>
        </nav>
      </div>
    </header>
  );
}
