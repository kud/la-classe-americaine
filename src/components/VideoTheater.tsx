import { ExternalLink, Film } from "lucide-react";

interface VideoTheaterProps {
  title: string;
  embedUrl: string;
  fallbackUrl: string;
  provider: string;
  note?: string;
}

export function VideoTheater({
  title,
  embedUrl,
  fallbackUrl,
  provider,
  note,
}: VideoTheaterProps) {
  return (
    <div className="press-box-ink overflow-hidden">
      <div className="film-sprockets" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-2 border-y-2 border-[var(--yellow)]/40 bg-[var(--ink)] px-4 py-2.5 font-typewriter text-xs uppercase tracking-[0.14em] text-[var(--paper)]">
        <span className="inline-flex items-center gap-2 font-bold text-[var(--yellow)]">
          <Film className="h-4 w-4" aria-hidden="true" />
          Cabine de projection · {provider}
        </span>
        <a
          href={fallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-[var(--yellow)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--yellow)] transition-colors hover:bg-[var(--yellow)] hover:text-[var(--ink)]"
        >
          Ouvrir la source
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <div className="relative aspect-video w-full bg-black">
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {note && (
        <div className="border-t border-[var(--paper)]/20 bg-[var(--ink)] px-4 py-2.5 font-typewriter text-xs text-[var(--paper)]/80">
          {note}
        </div>
      )}

      <div className="film-sprockets" aria-hidden="true" />
    </div>
  );
}
