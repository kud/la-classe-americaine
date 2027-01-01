import type { Metadata } from "next";
import Link from "next/link";
import { MEDIA_EMBEDS } from "@/data/film";
import { VideoTheater } from "@/components/VideoTheater";

export const metadata: Metadata = {
  title: "Le documentaire",
  description:
    "Rencontre avec Michel Hazanavicius et Dominique Mézerette sur la fabrication de La Classe américaine.",
  alternates: { canonical: "/docu" },
};

export default function DocuPage() {
  const { docu } = MEDIA_EMBEDS;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        Les coulisses · Entretien Télérama
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-5xl">
        Rencontre avec les réalisateurs
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[var(--cinema-paper-muted)]">
        Michel Hazanavicius et Dominique Mézerette reviennent sur la commande
        Warner Bros. / Canal+, le dérushage, le montage et le travail avec les
        grands comédiens de doublage.
      </p>

      <div className="mt-6">
        <VideoTheater
          title={docu.title}
          embedUrl={docu.embedUrl}
          fallbackUrl={docu.fallbackUrl}
          provider={docu.provider}
          note={docu.note}
        />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/film"
          className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-4 py-2.5 text-sm font-bold text-[var(--cinema-ink)] hover:bg-[var(--cinema-yellow-hover)]"
        >
          Voir le flim entier →
        </Link>
        <Link
          href="/bonus"
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          Bonus : Derrick contre Superman
        </Link>
      </div>
    </div>
  );
}