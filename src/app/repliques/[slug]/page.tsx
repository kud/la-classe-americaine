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
        className="inline-flex items-center gap-2 font-typewriter text-xs font-bold uppercase underline underline-offset-4 hover:text-[var(--red)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour à la gazette
      </Link>

      <article className="press-box mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 font-typewriter text-xs uppercase tracking-[0.16em] text-[#7fb0ff]">
          <span className="font-bold">
            Pièce d&apos;archive n°&nbsp;{String(quote.n).padStart(2, "0")}
          </span>
          <span className="text-white/80">
            La Classe américaine · 1993
          </span>
        </div>

        <div className="bg-[var(--paper-card)] px-6 py-12 sm:px-12 sm:py-16">
          <blockquote className="text-center">
            <h1 className="font-editorial text-3xl font-bold leading-snug text-[var(--ink)] sm:text-5xl">
              «&nbsp;{quote.text}&nbsp;»
            </h1>
            <footer className="mt-6 space-y-2 text-sm text-[var(--ink)]">
              {speaker && (
                <p className="font-typewriter text-xs uppercase">
                  <span className="bg-[var(--yellow)] px-2 py-0.5 font-bold text-white">
                    {speaker.name}
                  </span>
                  {speaker.actor ? ` · Image : ${speaker.actor}` : ""}
                  {speaker.voice ? ` · Voix VF : ${speaker.voice}` : ""}
                </p>
              )}
              <p className="font-typewriter text-xs text-[var(--ink-soft)]">
                {quote.scene}
              </p>
            </footer>
          </blockquote>

          <div className="mt-8 flex justify-center">
            <CopyQuoteButton text={quote.text} attribution={attribution} />
          </div>
        </div>

        <div className="border-t border-[var(--paper-rule)] bg-[var(--paper-kraft)] px-5 py-3 font-typewriter text-[11px] text-[var(--ink-soft)]">
          Source attestée&nbsp;: {quote.source}
        </div>
      </article>

      <nav
        aria-label="Navigation entre répliques"
        className="mt-6 flex items-center justify-between gap-4"
      >
        <Link
          href={`/repliques/${prev.slug}`}
          className="press-btn bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Pièce #{String(prev.n).padStart(2, "0")}
        </Link>
        <Link
          href={`/repliques/${next.slug}`}
          className="press-btn bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-white"
        >
          Pièce #{String(next.n).padStart(2, "0")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
