import Image from "next/image";
import Link from "next/link";
import { Play, Sparkles, Ticket } from "lucide-react";
import { QuoteMachine } from "@/components/QuoteMachine";
import { WitnessBoard } from "@/components/WitnessBoard";
import { DoorbellGag } from "@/components/DoorbellGag";
import { ClassDetector } from "@/components/ClassDetector";

const TICKETS = [
  {
    num: "N° 001",
    href: "/film",
    kicker: "Séance intégrale",
    title: "Voir le flim",
    desc: "La version complète de 1993 sur Internet Archive. Zéro cyclimse garanti.",
    stub: "70 MIN · VF",
    tone: "bg-[var(--ink)] text-white",
    muted: "text-white/75",
    heading: "text-white group-hover:text-[#7fb0ff]",
    border: "border-white/40",
  },
  {
    num: "N° 002",
    href: "/docu",
    kicker: "Entretien · Télérama",
    title: "Le documentaire",
    desc: "Hazanavicius et Mézerette racontent comment ils ont monté 50 films Warner.",
    stub: "COULISSES",
    tone: "bg-[var(--paper-card)] text-[var(--ink)]",
    muted: "text-[var(--ink-soft)]",
    heading: "text-[var(--ink)] group-hover:text-[var(--red)]",
    border: "border-[var(--ink)]",
  },
  {
    num: "N° 003",
    href: "/bonus",
    kicker: "Bonus · Sept. 1992",
    title: "Derrick vs Superman",
    desc: "Le premier détournement du duo pour Canal+, avant La Classe américaine.",
    stub: "16 MIN",
    tone: "bg-[var(--paper-card)] text-[var(--ink)]",
    muted: "text-[var(--ink-soft)]",
    heading: "text-[var(--ink)] group-hover:text-[var(--red)]",
    border: "border-[var(--ink)]",
  },
  {
    num: "N° 004",
    href: "/download",
    kicker: "Archive.org",
    title: "Garder la copie",
    desc: "Jamais sorti en DVD officiel — la copie d'archive reste à portée de clic.",
    stub: "ARCHIVE",
    tone: "bg-[var(--yellow)] text-white",
    muted: "text-white/80",
    heading: "text-white group-hover:underline",
    border: "border-white/40",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:px-6 sm:py-10">
      {/* LA UNE DU MAGAZINE ------------------------------------------------ */}
      <section aria-labelledby="une-titre" className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Colonne principale : grande manchette + photo de Une */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[var(--red)] px-2.5 py-0.5 font-typewriter text-xs font-bold uppercase tracking-[0.14em] text-white">
                Dernière heure
              </span>
              <span className="font-typewriter text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                Au large de Pom Pom Galli · Affaire Abitbol
              </span>
            </div>

            <h1
              id="une-titre"
              className="mt-3 font-poster text-5xl uppercase leading-[1.06] text-[var(--ink)] sm:text-7xl"
            >
              «&nbsp;Ah, monde de merde&nbsp;!&nbsp;»
            </h1>

            <p className="mt-4 max-w-2xl font-editorial text-xl leading-snug text-[var(--ink)] sm:text-2xl">
              <strong>L&apos;homme le plus classe du monde est mort.</strong>{" "}
              Avant de disparaître au large de Pom Pom Galli, George Abitbol
              laisse quatre mots énigmatiques. Dave, Peter et Steven mènent
              l&apos;enquête pendant 70&nbsp;minutes sur Canal+.
            </p>
          </div>

          {/* Photo de Une façon magazine cinéma */}
          <figure className="press-box relative overflow-hidden p-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink)]">
              <Image
                src="/george_big.jpg"
                alt="George Abitbol (John Wayne) — l'homme le plus classe du monde"
                fill
                priority
                unoptimized
                decoding="sync"
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover object-[50%_18%]"
              />
              {/* Tampon rouge incliné sur la photo */}
              <div className="pointer-events-none absolute right-3 bottom-3 sm:right-5 sm:bottom-5">
                <span className="rubber-stamp bg-white/95 text-sm sm:text-lg">
                  Homme le plus classe
                </span>
              </div>
              <div className="absolute top-3 left-3 bg-[var(--yellow)] px-2.5 py-1 font-typewriter text-[11px] font-bold uppercase text-white">
                Fig. 1 · George Abitbol
              </div>
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 font-typewriter text-xs text-[var(--ink-soft)]">
              <span>
                George Abitbol (John Wayne · voix de Raymond Loyer), l&apos;homme
                le plus classe du monde depuis plus de 15 ans.
              </span>
              <span className="font-bold uppercase text-[var(--ink)]">
                Archives Warner détournées
              </span>
            </figcaption>
          </figure>

          {/* Actions de Une */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/film"
              className="press-btn bg-[var(--red)] px-6 py-3.5 text-sm text-white hover:bg-[var(--red-dark)]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Voir le flim en entier (70 min)
            </Link>
            <a
              href="#test-classe"
              className="press-btn bg-[var(--yellow)] px-5 py-3.5 text-sm text-white hover:bg-[var(--yellow-hover)]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tester ma classe
            </a>
            <a
              href="#repliques"
              className="font-typewriter text-xs font-bold uppercase underline underline-offset-4 hover:text-[var(--red)]"
            >
              Lire les 18 répliques ↓
            </a>
          </div>
        </div>

        {/* Colonne droite : Affiche sérigraphiée scotchée + Gag sonnette */}
        <aside className="flex flex-col gap-6">
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
            <div className="tape-strip" aria-hidden="true" />
            <Link
              href="/film"
              className="press-box block rotate-[0.8deg] p-2 transition-transform hover:rotate-0"
              title="Cliquer pour lancer la séance du flim"
            >
              <Image
                src="/poster.jpg"
                alt="Affiche sérigraphiée La Classe américaine — Monde de merde"
                width={720}
                height={1020}
                priority
                unoptimized
                className="h-auto w-full border border-[var(--ink)]"
              />
              <span className="mt-2 block text-center font-typewriter text-[11px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                Affiche culte · Cliquer pour voir le flim →
              </span>
            </Link>
          </div>

          <DoorbellGag />
        </aside>
      </section>

      {/* CARTE DE POM POM GALLI (bandeau cinémascope) ---------------------- */}
      <div className="press-box-ink relative overflow-hidden">
        <div className="relative h-24 w-full sm:h-32">
          <Image
            src="/header.jpg"
            alt="Carte ancienne de l'atoll de Pom Pom Galli et George Abitbol"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-left opacity-90"
          />
          <div className="absolute inset-0 flex items-center justify-end bg-gradient-to-r from-transparent via-[var(--ink)]/35 to-[var(--ink)]/95 px-5 sm:px-8">
            <div className="max-w-md text-right">
              <p className="font-typewriter text-[11px] font-bold uppercase tracking-[0.18em] text-[#7fb0ff]">
                Expédition cartographique · 1993
              </p>
              <p className="mt-1 font-editorial text-sm italic text-white sm:text-base">
                50 films Warner Bros. découpés au scalpel et redoublés par les
                vraies voix françaises d&apos;Hollywood.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BILLETTERIE / PROGRAMME DE LA SOIRÉE ------------------------------ */}
      <section aria-labelledby="programme-titre">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--ink)] pb-2.5">
          <div>
            <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Guichet du soir · Entrée libre
            </p>
            <h2
              id="programme-titre"
              className="mt-1 font-poster text-3xl uppercase leading-none text-[var(--ink)] sm:text-4xl"
            >
              Vos billets de projection
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-typewriter text-xs font-bold uppercase text-[var(--ink-soft)]">
            <Ticket className="h-4 w-4" aria-hidden="true" />4 séances disponibles
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TICKETS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`cinema-ticket group flex flex-col justify-between ${t.tone}`}
            >
              <div className="p-4">
                <div
                  className={`flex items-center justify-between gap-2 font-typewriter text-[10px] font-bold uppercase tracking-[0.14em] ${t.muted}`}
                >
                  <span className="shrink-0 whitespace-nowrap">{t.num}</span>
                  <span className="text-right">{t.kicker}</span>
                </div>
                <h3
                  className={`mt-2 font-poster text-2xl uppercase leading-tight ${t.heading}`}
                >
                  {t.title}
                </h3>
                <p className={`mt-2 text-sm leading-snug ${t.muted}`}>
                  {t.desc}
                </p>
              </div>
              <div
                className={`flex items-center justify-between border-t border-dashed ${t.border} px-4 py-2.5 font-typewriter text-xs font-bold uppercase`}
              >
                <span>{t.stub}</span>
                <span className="transition-transform group-hover:translate-x-1">
                  Ouvrir →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEUILLE DE DOUBLAGE (MACHINE À RÉPLIQUES) ------------------------- */}
      <section id="repliques" aria-labelledby="repliques-titre">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--ink)] pb-2.5">
          <div>
            <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Archives sonores · 18 répliques attestées
            </p>
            <h2
              id="repliques-titre"
              className="mt-1 font-poster text-3xl uppercase leading-none text-[var(--ink)] sm:text-4xl"
            >
              La boîte à répliques
            </h2>
          </div>
          <span className="font-typewriter text-xs text-[var(--ink-soft)]">
            Zéro citation inventée, zéro OSS 117.
          </span>
        </div>

        <QuoteMachine />
      </section>

      {/* COUPON-RÉPONSE LOUFOQUE : CONTRÔLE DE CLASSE ---------------------- */}
      <ClassDetector />

      {/* MUR D'ENQUÊTE DES TÉMOINS ----------------------------------------- */}
      <section aria-labelledby="enquete-titre">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--ink)] pb-2.5">
          <div>
            <p className="font-typewriter text-xs font-bold uppercase tracking-[0.16em] text-[var(--red)]">
              Enquête spéciale · Salle de rédaction
            </p>
            <h2
              id="enquete-titre"
              className="font-poster text-3xl uppercase text-[var(--ink)] sm:text-4xl"
            >
              Le mur des témoins
            </h2>
          </div>
          <span className="font-typewriter text-xs uppercase text-[var(--ink-soft)]">
            Toutes les pièces sont cliquables
          </span>
        </div>

        <WitnessBoard />
      </section>

      {/* PETITES ANNONCES & FAITS DIVERS ----------------------------------- */}
      <section
        aria-labelledby="annonces-titre"
        className="border-t-4 border-[var(--ink)] pt-6"
      >
        <h2
          id="annonces-titre"
          className="font-poster text-2xl uppercase text-[var(--ink)]"
        >
          Petites annonces &amp; errata de la rédaction
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="border-2 border-[var(--ink)] bg-[var(--paper-card)] p-4">
            <p className="font-typewriter text-xs font-bold uppercase text-[var(--red)]">
              Avis de recherche
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
              Toute personne sachant exactement ce que George Abitbol entendait
              par <em>«&nbsp;Ah, monde de merde&nbsp;!&nbsp;»</em> est priée de
              contacter Dave, Peter ou Steven avant le bouclage.
            </p>
          </div>
          <div className="border-2 border-[var(--ink)] bg-[var(--paper-card)] p-4">
            <p className="font-typewriter text-xs font-bold uppercase text-[var(--red)]">
              Erratum permanent
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
              La rédaction confirme que <strong>flim</strong> et{" "}
              <strong>cyclimse</strong> sont orthographiés conformément au
              carton officiel du 31 décembre 1993. Nos excuses au correcteur.
            </p>
          </div>
          <div className="border-2 border-[var(--ink)] bg-[var(--paper-card)] p-4">
            <p className="font-typewriter text-xs font-bold uppercase text-[var(--red)]">
              Droit de réponse
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
              Orson Welles nous prie de rappeler qu&apos;il n&apos;aime pas les
              voleurs et les fils de pute. <em>Pas mal, non&nbsp;? C&apos;est
              français.</em>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
