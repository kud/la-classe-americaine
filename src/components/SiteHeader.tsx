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
    <header className="relative z-30 border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Carton d'ouverture Canal+ 1993 */}
      <div className="bg-[var(--ink)] text-[var(--paper)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <p className="font-typewriter text-[11px] uppercase tracking-[0.12em] sm:text-xs">
            <strong className="text-[var(--yellow)]">Attention&nbsp;!</strong>{" "}
            Ce flim n&apos;est pas un flim sur le cyclimse. Merci de votre
            compréhension.
          </p>
          <button
            type="button"
            onClick={handleCyclimse}
            className="cursor-pointer border border-[var(--yellow)] bg-transparent px-2.5 py-0.5 font-typewriter text-[11px] font-bold uppercase tracking-wider text-[var(--yellow)] transition-colors hover:bg-[var(--yellow)] hover:text-[var(--ink)]"
          >
            C&apos;est sur le cyclimse&nbsp;?
          </button>
        </div>
      </div>

      {/* Réponse tamponnée pince-sans-rire */}
      {showStamp && (
        <div className="border-b-2 border-[var(--ink)] bg-[var(--yellow)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                key={cyclimseClicks}
                className="rubber-stamp animate-stamp bg-[var(--paper-card)] text-lg"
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
              className="cursor-pointer border-2 border-[var(--ink)] bg-[var(--paper-card)] px-2.5 py-1 font-typewriter text-xs font-bold uppercase text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              Compris ✕
            </button>
          </div>
        </div>
      )}

      {/* Manchette de journal */}
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)] pb-2 font-typewriter text-[11px] uppercase tracking-[0.12em] text-[var(--ink-soft)]">
          <span>N° 1993 · Édition spéciale</span>
          <span className="font-bold text-[var(--ink)]">
            Jeudi 31 décembre 1993 · Canal+ 20 h 35
          </span>
          <span className="hidden sm:inline">Prix&nbsp;: 1 flim (VF)</span>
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
                <span className="bg-[var(--red)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--paper)]">
                  Non, on dit bien FLIM.
                </span>
              )}
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="border-2 border-[var(--ink)] bg-[var(--paper-card)] px-3 py-1.5 text-right font-typewriter text-[11px] leading-tight">
              <div className="font-bold uppercase text-[var(--red)]">
                Météo Pom Pom Galli
              </div>
              <div className="text-[var(--ink-soft)]">
                Mer d&apos;huile · Grande classe
              </div>
            </div>
          </div>
        </div>

        <div className="double-rule" />

        {/* Rubriques du journal */}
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
                  className={`border-2 px-3 py-1.5 font-typewriter text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--yellow)]"
                      : "border-transparent bg-transparent text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--yellow)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#test-classe"
            className="hidden border-2 border-[var(--ink)] bg-[var(--yellow)] px-3 py-1.5 font-typewriter text-xs font-bold uppercase tracking-wider text-[var(--ink)] shadow-[2px_2px_0_var(--ink)] transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            ★ Contrôle de classe
          </Link>
        </nav>
      </div>
    </header>
  );
}
