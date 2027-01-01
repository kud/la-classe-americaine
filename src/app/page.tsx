import Image from "next/image";
import Link from "next/link";
import { Clapperboard, Download, Film, Info, Play, Sparkles } from "lucide-react";
import { SOURCE_FILMS } from "@/data/film";
import { QuoteMachine } from "@/components/QuoteMachine";
import { WitnessBoard } from "@/components/WitnessBoard";

const PROGRAM_CARDS = [
  {
    href: "/film",
    tag: "20 h 35 · 70 min",
    title: "Voir le flim",
    desc: "La version intégrale de 1993, lisible directement via Internet Archive.",
    icon: Play,
  },
  {
    href: "/docu",
    tag: "Entretien · Télérama",
    title: "Le documentaire",
    desc: "Michel Hazanavicius et Dominique Mézerette racontent comment ils ont monté le film.",
    icon: Clapperboard,
  },
  {
    href: "/bonus",
    tag: "Sept. 1992 · 16 min",
    title: "Derrick contre Superman",
    desc: "Le premier détournement du duo pour Canal+, avant La Classe américaine.",
    icon: Sparkles,
  },
  {
    href: "/download",
    tag: "Archive.org",
    title: "Télécharger la copie",
    desc: "Accès direct à l'archive en ligne du film pour le garder sous la main.",
    icon: Download,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero — compact so both desktop (1440x900) and phone (390x844) show the primary CTA immediately */}
      <section className="grid items-center gap-8 py-8 md:grid-cols-[1.25fr_0.9fr] md:py-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-3 py-1 font-code text-[11px] uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
            <span
              className="h-2 w-2 rounded-full bg-[var(--cinema-red)]"
              aria-hidden="true"
            />
            Canal+ · 31 décembre 1993 · 20 h 35
          </p>

          <h1 className="mt-4 font-poster text-5xl leading-[0.95] uppercase text-[var(--cinema-paper)] sm:text-6xl lg:text-7xl">
            La Classe
            <span className="block text-[var(--cinema-yellow)]">
              américaine
            </span>
          </h1>

          <p className="mt-4 max-w-xl font-editorial text-lg text-[var(--cinema-paper)]/95 sm:text-xl">
            Au large de Pom Pom Galli, l&apos;homme le plus classe du monde
            meurt en prononçant ces derniers mots&nbsp;:{" "}
            <span className="text-[var(--cinema-yellow)]">
              «&nbsp;Ah, monde de merde&thinsp;!&nbsp;»
            </span>{" "}
            Trois journalistes mènent l&apos;enquête.
          </p>

          <p className="mt-3 max-w-xl text-sm text-[var(--cinema-paper-muted)]">
            Un flim de Michel Hazanavicius et Dominique Mézerette, monté à
            partir d&apos;une cinquantaine de films Warner Bros. et redoublé en
            français.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/film"
              className="inline-flex items-center gap-2 rounded bg-[var(--cinema-yellow)] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[var(--cinema-ink)] shadow-lg transition-colors hover:bg-[var(--cinema-yellow-hover)]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Voir le flim (70 min)
            </Link>
            <a
              href="#repliques"
              className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-3 text-sm font-semibold text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
            >
              <Film className="h-4 w-4" aria-hidden="true" />
              Les répliques
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-[var(--cinema-paper-muted)] hover:text-[var(--cinema-paper)]"
            >
              <Info className="h-4 w-4" aria-hidden="true" />
              Fiche technique
            </Link>
          </div>
        </div>

        {/* George Abitbol framed portrait */}
        <figure className="overflow-hidden rounded-xl border border-[var(--cinema-border)] bg-[#09090d] shadow-2xl">
          <div className="sprockets" aria-hidden="true" />
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-[5/4]">
            <Image
              src="/george_big.jpg"
              alt="George Abitbol (John Wayne)"
              width={640}
              height={720}
              priority
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent px-4 pb-4 pt-10 text-center">
              <p className="font-editorial text-lg text-[var(--cinema-yellow)] sm:text-xl">
                «&nbsp;Ah, monde de merde&thinsp;!&nbsp;»
              </p>
              <p className="mt-1 font-code text-[11px] uppercase tracking-[0.14em] text-[var(--cinema-paper-muted)]">
                George Abitbol · John Wayne · Voix de Raymond Loyer
              </p>
            </div>
          </div>
          <div className="sprockets" aria-hidden="true" />
        </figure>
      </section>

      {/* Programme de la soirée */}
      <section
        aria-labelledby="programme-heading"
        className="border-t border-[var(--cinema-border)] py-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="programme-heading"
            className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]"
          >
            Au programme de la soirée
          </h2>
          <span className="font-code text-xs text-[var(--cinema-paper-muted)]">
            4 projections et archives disponibles
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-lg border border-[var(--cinema-border)] bg-[var(--cinema-surface)] p-4 transition-colors hover:border-[var(--cinema-yellow)] hover:bg-[var(--cinema-surface-2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-code text-[11px] uppercase tracking-[0.12em] text-[var(--cinema-yellow)]">
                      {card.tag}
                    </span>
                    <Icon
                      className="h-4 w-4 text-[var(--cinema-paper-muted)] transition-colors group-hover:text-[var(--cinema-yellow)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-poster text-xl uppercase tracking-wide text-[var(--cinema-paper)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--cinema-paper-muted)]">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-4 font-code text-xs text-[var(--cinema-yellow)]">
                  Ouvrir →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive Quote Machine */}
      <QuoteMachine />

      {/* The 9 Witnesses */}
      <WitnessBoard />

      {/* Collector Poster + Source Films */}
      <section
        aria-labelledby="genese-heading"
        className="grid items-center gap-8 border-t border-[var(--cinema-border)] py-14 md:grid-cols-[0.8fr_1.2fr]"
      >
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-[var(--cinema-border)] bg-[var(--cinema-paper)] p-2 shadow-2xl">
          <Image
            src="/poster.jpg"
            alt="Affiche de La Classe américaine"
            width={1000}
            height={1488}
            className="h-auto w-full rounded-lg"
          />
        </div>

        <div>
          <p className="font-code text-xs uppercase tracking-[0.2em] text-[var(--cinema-yellow)]">
            Warner Bros. × Canal+ · 1993
          </p>
          <h2
            id="genese-heading"
            className="mt-1 font-poster text-3xl uppercase tracking-wide text-[var(--cinema-paper)] sm:text-4xl"
          >
            Un détournement monté comme un vrai classique
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--cinema-paper-muted)]">
            En 1993, pour les cent ans du cinéma et les soixante-dix ans de la
            Warner Bros., le studio ouvre exceptionnellement son catalogue à
            Canal+. Michel Hazanavicius et Dominique Mézerette en tirent un
            long métrage de 70 minutes calqué sur la structure de{" "}
            <em className="text-[var(--cinema-paper)]">Citizen Kane</em>,
            remonté à partir d&apos;extraits des années 1952 à 1980 et confié
            aux grandes voix françaises de l&apos;époque.
          </p>

          <h3 className="mt-6 font-code text-xs uppercase tracking-[0.16em] text-[var(--cinema-yellow)]">
            Quelques films détournés (attestés)
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {SOURCE_FILMS.map((film) => (
              <li
                key={film.title}
                className="rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-2.5 py-1 font-code text-xs text-[var(--cinema-paper)]"
              >
                {film.title}{" "}
                <span className="text-[var(--cinema-paper-muted)]">
                  ({film.year})
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded bg-[var(--cinema-surface-2)] border border-[var(--cinema-border)] px-4 py-2.5 text-sm font-semibold text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
            >
              Lire toute la fiche technique →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
