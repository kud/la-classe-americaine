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
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        Bonus · Septembre 1992 · 16 minutes
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-5xl">
        Derrick contre Superman
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--cinema-paper-muted)]">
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

      <section className="mt-8 rounded-lg border border-[var(--cinema-border)] bg-[var(--cinema-surface)] p-5">
        <h2 className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
          Repères
        </h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[var(--cinema-paper-muted)]">
              Réalisation
            </dt>
            <dd className="font-medium text-[var(--cinema-paper)]">
              Michel Hazanavicius &amp; Dominique Mézerette
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--cinema-paper-muted)]">
              Production
            </dt>
            <dd className="font-medium text-[var(--cinema-paper)]">
              Ève Vercel, Robert Nador (Dune / Canal+)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--cinema-paper-muted)]">
              Images d&apos;archives
            </dt>
            <dd className="font-medium text-[var(--cinema-paper)]">
              Horst Tappert, Roger Hanin, Roger Moore, David Soul
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--cinema-paper-muted)]">Voix</dt>
            <dd className="font-medium text-[var(--cinema-paper)]">
              Patrick Burgel, Évelyne Grandjean
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/film"
          className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-4 py-2.5 text-sm font-bold text-[var(--cinema-ink)] hover:bg-[var(--cinema-yellow-hover)]"
        >
          Voir La Classe américaine →
        </Link>
        <Link
          href="/docu"
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          Rencontre avec les réalisateurs
        </Link>
      </div>
    </div>
  );
}