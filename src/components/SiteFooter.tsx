import Link from "next/link";
import { ARCHIVE_DETAILS_URL, WIKIPEDIA_URL } from "@/data/film";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-4 border-[var(--ink)] bg-[var(--paper-kraft)] text-[var(--ink)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-poster text-2xl uppercase">
              La Classe américaine
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-soft)]">
              Gazette hommage non officielle au{" "}
              <strong className="text-[var(--ink)]">Grand Détournement</strong>{" "}
              (1993) de Michel Hazanavicius et Dominique Mézerette. Imprimée au
              large de Pom Pom Galli — aucun vélo n&apos;a été maltraité.
            </p>
          </div>

          <div>
            <h2 className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Rubriques
            </h2>
            <ul className="mt-3 space-y-1.5 font-typewriter text-xs font-bold uppercase">
              <li>
                <Link href="/film" className="hover:text-[var(--red)] hover:underline">
                  → Voir le flim (70 min)
                </Link>
              </li>
              <li>
                <Link href="/docu" className="hover:text-[var(--red)] hover:underline">
                  → Le documentaire Télérama
                </Link>
              </li>
              <li>
                <Link href="/bonus" className="hover:text-[var(--red)] hover:underline">
                  → Derrick contre Superman
                </Link>
              </li>
              <li>
                <Link href="/download" className="hover:text-[var(--red)] hover:underline">
                  → Télécharger la copie
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--red)] hover:underline">
                  → Fiche technique &amp; voix
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Sources &amp; Archives
            </h2>
            <ul className="mt-3 space-y-1.5 font-typewriter text-xs">
              <li>
                <a
                  href={ARCHIVE_DETAILS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-4 hover:text-[var(--red)]"
                >
                  Copie intégrale sur Archive.org ↗
                </a>
              </li>
              <li>
                <a
                  href={WIKIPEDIA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline underline-offset-4 hover:text-[var(--red)]"
                >
                  Article Wikipédia (fr) ↗
                </a>
              </li>
              <li className="pt-2 text-[var(--ink-soft)]">
                Toutes les répliques publiées ici sont attestées et vérifiées à
                chaque compilation.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--ink)] pt-4 font-typewriter text-[11px] uppercase tracking-wider text-[var(--ink-soft)]">
          <span>Dépôt légal : 31 décembre 1993 · 20 h 35 · Canal+</span>
          <span>Pas mal, non&nbsp;? C&apos;est français.</span>
        </div>
      </div>
    </footer>
  );
}
