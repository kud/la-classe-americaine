import type { Metadata } from "next";
import Link from "next/link";
import { Download, Info } from "lucide-react";
import { MEDIA_EMBEDS } from "@/data/film";
import { VideoTheater } from "@/components/VideoTheater";

export const metadata: Metadata = {
  title: "Voir le flim",
  description:
    "Regarder La Classe américaine : Le Grand Détournement (1993, 70 min) en intégralité.",
  alternates: { canonical: "/film" },
};

export default function FilmPage() {
  const { film } = MEDIA_EMBEDS;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        Séance intégrale · 70 minutes · VF
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-5xl">
        Voir le flim
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--cinema-paper-muted)]">
        Diffusé pour la première fois sur Canal+ le 31 décembre 1993 à 20 h 35.
        Installez-vous confortablement&nbsp;: aucun cyclimse n&apos;est au
        programme.
      </p>

      <div className="mt-6">
        <VideoTheater
          title={film.title}
          embedUrl={film.embedUrl}
          fallbackUrl={film.fallbackUrl}
          provider={film.provider}
          note={film.note}
        />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/download"
          className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-4 py-2.5 text-sm font-bold text-[var(--cinema-ink)] hover:bg-[var(--cinema-yellow-hover)]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Télécharger la copie (Archive.org)
        </Link>
        <Link
          href="/docu"
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          Voir le documentaire →
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          <Info className="h-4 w-4" aria-hidden="true" />
          Fiche technique &amp; voix
        </Link>
      </div>
    </div>
  );
}