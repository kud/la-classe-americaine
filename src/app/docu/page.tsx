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
      <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
        Billet n° 002 · Les coulisses · Entretien Télérama
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase text-[var(--ink)] sm:text-6xl">
        Rencontre avec les réalisateurs
      </h1>
      <p className="mt-2 max-w-2xl text-base text-[var(--ink-soft)]">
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
          className="press-btn bg-[var(--red)] px-4 py-2.5 text-xs text-white hover:bg-[var(--red-dark)]"
        >
          Voir le flim entier →
        </Link>
        <Link
          href="/bonus"
          className="press-btn bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-white"
        >
          Bonus : Derrick contre Superman
        </Link>
      </div>
    </div>
  );
}