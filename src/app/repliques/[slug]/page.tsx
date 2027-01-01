import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CHARACTERS } from "@/data/film";
import { QUOTES, attributedSpeaker, quoteBySlug } from "@/data/quotes";
import { CopyQuoteButton } from "@/components/CopyQuoteButton";

interface QuotePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return QUOTES.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({
  params,
}: QuotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const quote = quoteBySlug(slug);
  if (!quote) return { title: "Réplique introuvable" };
  return {
    title: `Réplique n° ${quote.n}`,
    description: `${quote.text} — La Classe américaine (1993).`,
    alternates: { canonical: `/repliques/${quote.slug}` },
  };
}

export default async function QuoteDetailPage({ params }: QuotePageProps) {
  const { slug } = await params;
  const idx = QUOTES.findIndex((q) => q.slug === slug);
  if (idx === -1) notFound();

  const quote = QUOTES[idx];
  const prev = QUOTES[(idx - 1 + QUOTES.length) % QUOTES.length];
  const next = QUOTES[(idx + 1) % QUOTES.length];

  const speakerId = attributedSpeaker(quote);
  const speaker = speakerId ? CHARACTERS[speakerId] : null;
  const attribution = speaker
    ? speaker.actor
      ? `${speaker.name} (${speaker.actor})`
      : speaker.name
    : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/#repliques"
        className="inline-flex items-center gap-2 text-sm text-[var(--cinema-paper-muted)] hover:text-[var(--cinema-yellow)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour aux répliques
      </Link>

      <article className="mt-6 overflow-hidden rounded-xl border border-[var(--cinema-border)] bg-[#09090d] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cinema-border)] bg-[#14141b] px-5 py-2.5 font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-paper-muted)]">
          <span>Bobine n°&nbsp;{String(quote.n).padStart(2, "0")}</span>
          <span>La Classe américaine · 1993</span>
        </div>

        <div className="crt-monitor px-6 py-12 sm:px-12 sm:py-16">
          <blockquote className="text-center">
            <h1 className="font-editorial text-3xl leading-snug text-[var(--cinema-yellow)] sm:text-5xl">
              «&nbsp;{quote.text}&nbsp;»
            </h1>
            <footer className="mt-6 space-y-1.5 text-sm text-[var(--cinema-paper)]">
              {speaker && (
                <p className="font-semibold">
                  {speaker.name}
                  {speaker.actor ? (
                    <span className="font-normal text-[var(--cinema-paper-muted)]">
                      {" "}
                      — {speaker.actor}
                    </span>
                  ) : null}
                  {speaker.voice ? (
                    <span className="font-normal text-[var(--cinema-paper-muted)]">
                      {" "}
                      · voix de {speaker.voice}
                    </span>
                  ) : null}
                </p>
              )}
              <p className="font-code text-xs text-[var(--cinema-paper-muted)]">
                {quote.scene}
              </p>
            </footer>
          </blockquote>

          <div className="mt-8 flex justify-center">
            <CopyQuoteButton text={quote.text} attribution={attribution} />
          </div>
        </div>

        <div className="border-t border-[var(--cinema-border)] bg-[#111117] px-5 py-3 font-code text-[11px] text-[var(--cinema-paper-muted)]">
          Source&nbsp;: {quote.source}
        </div>
      </article>

      <nav
        aria-label="Navigation entre répliques"
        className="mt-6 flex items-center justify-between gap-4"
      >
        <Link
          href={`/repliques/${prev.slug}`}
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Bobine #{String(prev.n).padStart(2, "0")}
        </Link>
        <Link
          href={`/repliques/${next.slug}`}
          className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-2.5 text-sm text-[var(--cinema-paper)] hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
        >
          Bobine #{String(next.n).padStart(2, "0")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
