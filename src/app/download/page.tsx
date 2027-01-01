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
      <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
        Archive · Seconde vie sur Internet
      </p>
      <h1 className="mt-1 font-poster text-4xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-5xl">
        Télécharger le flim
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--cinema-paper-muted)]">
        Pour des raisons de droits liés au catalogue Warner Bros.,{" "}
        <em>La Classe américaine</em> n&apos;a jamais fait l&apos;objet
        d&apos;une édition DVD ou Blu-ray officielle. Une copie du téléfilm de
        1993 est conservée sur Internet Archive.
      </p>

      <div className="mt-8 rounded-xl border border-[var(--cinema-border)] bg-[var(--cinema-surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
              Internet Archive
            </p>
            <h2 className="mt-1 font-poster text-2xl uppercase tracking-wide text-[var(--cinema-paper)]">
              La Classe américaine (1993) — Version intégrale
            </h2>
            <p className="mt-2 text-sm text-[var(--cinema-paper-muted)]">
              70 minutes · Version française originale · Diffusion Canal+ du 31
              décembre 1993.
            </p>
          </div>
          <Download
            className="h-7 w-7 text-[var(--cinema-yellow)]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={ARCHIVE_DETAILS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-5 py-3 text-sm font-bold text-[var(--cinema-ink)] transition-colors hover:bg-[var(--cinema-yellow-hover)]"
          >
            Accéder à la copie sur Archive.org
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/film"
            className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface-2)] px-4 py-3 text-sm font-semibold text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Ou regarder directement ici
          </Link>
        </div>
      </div>
    </div>
  );
}