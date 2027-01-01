import { ExternalLink } from "lucide-react";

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
    <div className="overflow-hidden rounded-xl border border-[var(--cinema-border)] bg-[#08080b] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cinema-border)] bg-[#14141b] px-4 py-2.5 font-code text-xs text-[var(--cinema-paper-muted)]">
        <span className="uppercase tracking-[0.15em]">
          Projection · {provider}
        </span>
        <a
          href={fallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--cinema-yellow)] hover:underline"
        >
          Ouvrir sur {provider}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
        />
      </div>

      {note && (
        <div className="border-t border-[var(--cinema-border)] bg-[#111117] px-4 py-3 text-xs text-[var(--cinema-paper-muted)]">
          {note}
        </div>
      )}
    </div>
  );
}
