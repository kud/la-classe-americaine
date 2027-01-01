import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, Play } from "lucide-react";
import { ARCHIVE_DETAILS_URL } from "@/data/film";

export const metadata: Metadata = {
  title: "Télécharger",
  description:
    "Télécharger la copie d'archive de La Classe américaine (1993) sur Internet Archive.",
  alternates: { canonical: "/download" },
};

export default function DownloadPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
        Billet n° 004 · Archive · Seconde vie sur Internet
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase text-[var(--ink)] sm:text-6xl">
        Télécharger le flim
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
        Pour des raisons de droits liés au catalogue Warner Bros.,{" "}
        <em>La Classe américaine</em> n&apos;a jamais fait l&apos;objet
        d&apos;une édition DVD ou Blu-ray officielle. Une copie du téléfilm de
        1993 est conservée sur Internet Archive.
      </p>

      <div className="press-box mt-8 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[var(--ink)] pb-4">
          <div>
            <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Internet Archive · Copie de conservation
            </p>
            <h2 className="mt-1 font-poster text-2xl uppercase text-[var(--ink)] sm:text-3xl">
              La Classe américaine (1993) — Version intégrale
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              70 minutes · Version française originale · Diffusion Canal+ du 31
              décembre 1993.
            </p>
          </div>
          <span className="border-2 border-[var(--ink)] bg-[var(--yellow)] p-2.5">
            <Download className="h-6 w-6 text-[var(--ink)]" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={ARCHIVE_DETAILS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="press-btn bg-[var(--yellow)] px-5 py-3 text-xs text-[var(--ink)] hover:bg-[var(--yellow-hover)]"
          >
            Accéder à la copie sur Archive.org
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/film"
            className="press-btn bg-[var(--paper)] px-4 py-3 text-xs text-[var(--ink)] hover:bg-[var(--yellow)]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Ou regarder directement ici
          </Link>
        </div>
      </div>
    </div>
  );
}