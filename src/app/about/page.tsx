import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import {
  CREDITS,
  ON_SCREEN_ACTORS,
  SOURCE_FILMS,
  VOICES,
  WIKIPEDIA_URL,
} from "@/data/film";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Histoire, fiche technique, comédiens de doublage et films détournés dans La Classe américaine (1993).",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        Dossier technique · 1993
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-5xl">
        À propos du Grand Détournement
      </h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-sm leading-relaxed text-[var(--cinema-paper-muted)]">
          <p>
            <strong className="text-[var(--cinema-paper)]">
              La Classe américaine
            </strong>{" "}
            (sous-titré <em>Le Grand Détournement</em>) est un téléfilm français
            écrit et réalisé par{" "}
            <strong className="text-[var(--cinema-paper)]">
              Michel Hazanavicius
            </strong>{" "}
            et{" "}
            <strong className="text-[var(--cinema-paper)]">
              Dominique Mézerette
            </strong>
            , diffusé pour la première fois sur Canal+ le 31 décembre 1993 à
            20 h 35.
          </p>
          <p>
            L&apos;intégralité du film est composée d&apos;extraits d&apos;une
            cinquantaine de longs métrages du catalogue Warner Bros. (de 1952 à
            1980), montés bout à bout pour former une enquête policière calquée
            sur <em>Citizen Kane</em> et entièrement redoublés en français par
            les voix historiques de John Wayne, Paul Newman, Dustin Hoffman,
            Robert Redford, Burt Lancaster, Dean Martin, Frank Sinatra ou Orson
            Welles.
          </p>
          <p>
            Le film a connu une rediffusion sur la chaîne Festival en 2004, une
            projection au Centre Pompidou le 11 avril 2009 en présence des
            réalisateurs, et une immense seconde vie en ligne.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={WIKIPEDIA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-4 py-2.5 text-sm font-bold text-[var(--cinema-ink)] hover:bg-[var(--cinema-yellow-hover)]"
            >
              Lire l&apos;article Wikipédia (fr)
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/film"
              className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
            >
              Voir le flim →
            </Link>
          </div>
        </div>

        {/* Fiche technique */}
        <section className="rounded-xl border border-[var(--cinema-border)] bg-[var(--cinema-surface)] p-5">
          <h2 className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
            Fiche technique
          </h2>
          <dl className="mt-4 divide-y divide-[var(--cinema-border)] text-sm">
            {CREDITS.map((c) => (
              <div
                key={c.role}
                className="flex flex-wrap justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="text-[var(--cinema-paper-muted)]">{c.role}</dt>
                <dd className="text-right font-medium text-[var(--cinema-paper)]">
                  {c.names.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Voix françaises */}
      <section className="mt-12 border-t border-[var(--cinema-border)] pt-10">
        <h2 className="font-poster text-2xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-3xl">
          Les voix françaises (attestées)
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VOICES.map((v) => (
            <div
              key={v.name}
              className="rounded-lg border border-[var(--cinema-border)] bg-[var(--cinema-surface)] p-4"
            >
              <p className="font-semibold text-[var(--cinema-paper)]">
                {v.name}
              </p>
              <p className="mt-1 text-xs text-[var(--cinema-paper-muted)]">
                {v.roles.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Acteurs à l'écran + films sources */}
      <section className="mt-12 grid gap-8 border-t border-[var(--cinema-border)] pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-poster text-2xl uppercase tracking-wide text-[var(--cinema-paper)]">
            À l&apos;image (catalogue Warner)
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ON_SCREEN_ACTORS.map((actor) => (
              <li
                key={actor}
                className="rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-3 py-1.5 text-sm text-[var(--cinema-paper)]"
              >
                {actor}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-poster text-2xl uppercase tracking-wide text-[var(--cinema-paper)]">
            Films sources attestés
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--cinema-paper-muted)]">
            {SOURCE_FILMS.map((film) => (
              <li
                key={film.title}
                className="flex items-baseline justify-between gap-2 border-b border-[var(--cinema-border)]/60 pb-1.5"
              >
                <span className="text-[var(--cinema-paper)]">
                  {film.title}
                  {film.frenchTitle ? ` (${film.frenchTitle})` : ""}
                </span>
                <span className="font-code text-xs">{film.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}