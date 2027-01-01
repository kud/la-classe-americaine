import type { Metadata } from "next";
import Link from "next/link";
import { MEDIA_EMBEDS } from "@/data/film";
import { VideoTheater } from "@/components/VideoTheater";

export const metadata: Metadata = {
  title: "Bonus — Derrick contre Superman",
  description:
    "Derrick contre Superman (septembre 1992, 16 min), le premier détournement de Michel Hazanavicius et Dominique Mézerette.",
  alternates: { canonical: "/bonus" },
};

export default function BonusPage() {
  const { bonus } = MEDIA_EMBEDS;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
        Billet n° 003 · Bonus · Septembre 1992 · 16 minutes
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase text-[var(--ink)] sm:text-6xl">
        Derrick contre Superman
      </h1>
      <p className="mt-2 max-w-2xl text-base text-[var(--ink-soft)]">
        Également intitulé <em>Eine grosse Fünf</em> : premier volet du
        triptyque du Grand Détournement, conçu et réalisé par Michel
        Hazanavicius et Dominique Mézerette pour Canal+ après la disparition de
        La Cinq.
      </p>

      <div className="mt-6">
        <VideoTheater
          title={bonus.title}
          embedUrl={bonus.embedUrl}
          fallbackUrl={bonus.fallbackUrl}
          provider={bonus.provider}
          note={bonus.note}
        />
      </div>

      <section className="press-box mt-8 p-5">
        <h2 className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
          Repères d&apos;archive
        </h2>
        <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
              Réalisation
            </dt>
            <dd className="mt-0.5 font-bold text-[var(--ink)]">
              Michel Hazanavicius &amp; Dominique Mézerette
            </dd>
          </div>
          <div>
            <dt className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
              Production
            </dt>
            <dd className="mt-0.5 font-bold text-[var(--ink)]">
              Ève Vercel, Robert Nador (Dune / Canal+)
            </dd>
          </div>
          <div>
            <dt className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
              Images d&apos;archives
            </dt>
            <dd className="mt-0.5 font-bold text-[var(--ink)]">
              Horst Tappert, Roger Hanin, Roger Moore, David Soul
            </dd>
          </div>
          <div>
            <dt className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
              Voix
            </dt>
            <dd className="mt-0.5 font-bold text-[var(--ink)]">
              Patrick Burgel, Évelyne Grandjean
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/film"
          className="press-btn bg-[var(--red)] px-4 py-2.5 text-xs text-white hover:bg-[var(--red-dark)]"
        >
          Voir La Classe américaine →
        </Link>
        <Link
          href="/docu"
          className="press-btn bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-white"
        >
          Rencontre avec les réalisateurs
        </Link>
      </div>
    </div>
  );
}