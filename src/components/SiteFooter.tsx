import Link from "next/link";
import { WIKIPEDIA_URL } from "@/data/film";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--cinema-border)] bg-[#0a0a0d]">
      <div className="sprockets" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-poster text-xl uppercase tracking-wider text-[var(--cinema-yellow)]">
              La Classe américaine
            </p>
            <p className="mt-2 max-w-md text-sm text-[var(--cinema-paper-muted)]">
              Un flim de Michel Hazanavicius et Dominique Mézerette. Produit par
              Dune et Canal+. Première diffusion le 31 décembre 1993 à 20 h 35.
            </p>
            <p className="mt-3 font-code text-xs text-[var(--cinema-paper-muted)]/80">
              Raccourcis clavier&nbsp;: <kbd className="rounded border border-[var(--cinema-border)] px-1.5 py-0.5">0</kbd> accueil ·{" "}
              <kbd className="rounded border border-[var(--cinema-border)] px-1.5 py-0.5">1</kbd>–
              <kbd className="rounded border border-[var(--cinema-border)] px-1.5 py-0.5">5</kbd> sections ·{" "}
              <kbd className="rounded border border-[var(--cinema-border)] px-1.5 py-0.5">R</kbd> réplique au hasard
            </p>
          </div>

          <div>
            <h2 className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
              Programme
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--cinema-paper-muted)]">
              <li>
                <Link href="/film" className="hover:text-[var(--cinema-paper)]">
                  Voir le flim (70 min)
                </Link>
              </li>
              <li>
                <Link href="/docu" className="hover:text-[var(--cinema-paper)]">
                  Le documentaire
                </Link>
              </li>
              <li>
                <Link href="/bonus" className="hover:text-[var(--cinema-paper)]">
                  Derrick contre Superman
                </Link>
              </li>
              <li>
                <Link href="/download" className="hover:text-[var(--cinema-paper)]">
                  Télécharger sur Archive.org
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
              Archives &amp; sources
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--cinema-paper-muted)]">
              <li>
                <Link href="/about" className="hover:text-[var(--cinema-paper)]">
                  Fiche technique &amp; voix françaises
                </Link>
              </li>
              <li>
                <a
                  href={WIKIPEDIA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--cinema-paper)]"
                >
                  Article Wikipédia (fr) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/kud/la-classe-americaine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--cinema-paper)]"
                >
                  Code source sur GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--cinema-border)] pt-5 text-xs text-[var(--cinema-paper-muted)]/75 flex flex-wrap items-center justify-between gap-2">
          <span>Site hommage non officiel. Aucune publicité, aucun traceur.</span>
          <span className="font-code">www.laclasseamericaine-leflim.fr</span>
        </div>
      </div>
    </footer>
  );
}
