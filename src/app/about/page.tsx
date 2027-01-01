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
      <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
        Dossier technique · 1993
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase text-[var(--ink)] sm:text-6xl">
        À propos du Grand Détournement
      </h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-base leading-relaxed text-[var(--ink)]">
          <p>
            <strong>La Classe américaine</strong> (sous-titré{" "}
            <em>Le Grand Détournement</em>) est un téléfilm français écrit et
            réalisé par <strong>Michel Hazanavicius</strong> et{" "}
            <strong>Dominique Mézerette</strong>, diffusé pour la première fois
            sur Canal+ le 31 décembre 1993 à 20 h 35.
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
          <p className="text-[var(--ink-soft)]">
            Le film a connu une rediffusion sur la chaîne Festival en 2004, une
            projection au Centre Pompidou le 11 avril 2009 en présence des
            réalisateurs, et une immense seconde vie en ligne.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={WIKIPEDIA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="press-btn bg-[var(--yellow)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow-hover)]"
            >
              Lire l&apos;article Wikipédia (fr)
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/film"
              className="press-btn bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow)]"
            >
              Voir le flim →
            </Link>
          </div>
        </div>

        {/* Fiche technique */}
        <section className="press-box p-5">
          <h2 className="border-b-2 border-[var(--ink)] pb-2 font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
            Fiche technique officielle
          </h2>
          <dl className="mt-3 divide-y divide-dashed divide-[var(--ink)]/40 text-sm">
            {CREDITS.map((c) => (
              <div
                key={c.role}
                className="flex flex-wrap justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
                  {c.role}
                </dt>
                <dd className="text-right font-bold text-[var(--ink)]">
                  {c.names.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Voix françaises */}
      <section className="mt-12 border-t-4 border-[var(--ink)] pt-8">
        <h2 className="font-poster text-3xl uppercase text-[var(--ink)]">
          Les voix françaises (attestées)
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VOICES.map((v) => (
            <div key={v.name} className="press-box p-4">
              <p className="font-editorial text-lg font-bold text-[var(--ink)]">
                {v.name}
              </p>
              <p className="mt-1 font-typewriter text-xs text-[var(--ink-soft)]">
                {v.roles.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Acteurs à l'écran + films sources */}
      <section className="mt-12 grid gap-8 border-t-4 border-[var(--ink)] pt-8 md:grid-cols-2">
        <div>
          <h2 className="font-poster text-2xl uppercase text-[var(--ink)]">
            À l&apos;image (catalogue Warner)
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ON_SCREEN_ACTORS.map((actor) => (
              <li
                key={actor}
                className="border-2 border-[var(--ink)] bg-[var(--paper-card)] px-3 py-1.5 font-typewriter text-xs font-bold uppercase text-[var(--ink)] shadow-[2px_2px_0_var(--ink)]"
              >
                {actor}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-poster text-2xl uppercase text-[var(--ink)]">
            Films sources attestés
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {SOURCE_FILMS.map((film) => (
              <li
                key={film.title}
                className="flex items-baseline justify-between gap-2 border-b border-dashed border-[var(--ink)]/40 pb-1.5"
              >
                <span className="font-bold text-[var(--ink)]">
                  {film.title}
                  {film.frenchTitle ? ` (${film.frenchTitle})` : ""}
                </span>
                <span className="font-typewriter text-xs font-bold text-[var(--red)]">
                  {film.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}