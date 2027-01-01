"use client";

import { useState } from "react";
import { RotateCcw, Scissors } from "lucide-react";

interface Option {
  label: string;
  tag: "classe" | "coquet" | "bac2" | "cyclimse";
}

interface Question {
  id: string;
  prompt: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "1. Ce flim parle-t-il de cyclimse ?",
    options: [
      { label: "Non, c'est marqué sur le carton.", tag: "classe" },
      { label: "Peut-être un tout petit peu ?", tag: "cyclimse" },
      {
        label: "Je préfère partir plutôt que d'entendre ça.",
        tag: "bac2",
      },
    ],
  },
  {
    id: "q2",
    prompt: "2. Votre analyse géopolitique à chaud :",
    options: [
      { label: "« Ah, monde de merde ! »", tag: "classe" },
      { label: "« Pas mal, non ? C'est français. »", tag: "bac2" },
      { label: "J'ajuste ma cravate en silence.", tag: "coquet" },
    ],
  },
  {
    id: "q3",
    prompt: "3. Votre qualification officielle :",
    options: [
      { label: "Bac + 2, les enfants.", tag: "bac2" },
      { label: "Journaliste toujours au téléphone.", tag: "classe" },
      { label: "Très bien sapé (un peu coquet).", tag: "coquet" },
    ],
  },
];

const VERDICTS = {
  classe: {
    stamp: "CLASSE CERTIFIÉE",
    title: "Presque aussi classe que George Abitbol.",
    note: "La rédaction valide votre dossier à l'unanimité. Le train des injures roule officiellement sur le rail de votre indifférence.",
  },
  bac2: {
    stamp: "BAC + 2 VALIDÉ",
    title: "C'est ça, la puissance intellectuelle.",
    note: "Orson Welles salue votre discernement. Pas mal, non ? C'est français.",
  },
  coquet: {
    stamp: "ALERTE AMALGAME",
    title: "Attention à la coquetterie.",
    note: "Comme le rappelle George à José : on ne confond pas un beau costume avec la vraie classe américaine.",
  },
  cyclimse: {
    stamp: "HORS-SUJET TOTAL",
    title: "Ce n'est toujours pas un flim sur le cyclimse.",
    note: "Dave, Peter et Steven vous recommandent de relire le bandeau tout en haut de la gazette avant de rendre votre copie.",
  },
};

export function ClassDetector() {
  const [answers, setAnswers] = useState<Record<string, Option["tag"]>>({});

  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === QUESTIONS.length;

  const computeVerdict = () => {
    const vals = Object.values(answers);
    if (vals.includes("cyclimse")) return VERDICTS.cyclimse;
    const counts = { classe: 0, bac2: 0, coquet: 0 };
    for (const v of vals) {
      if (v === "classe" || v === "bac2" || v === "coquet") counts[v]++;
    }
    if (counts.coquet >= 2) return VERDICTS.coquet;
    if (counts.bac2 >= 2) return VERDICTS.bac2;
    return VERDICTS.classe;
  };

  const verdict = complete ? computeVerdict() : null;

  return (
    <section
      id="test-classe"
      aria-labelledby="titre-test-classe"
      className="coupon-box relative p-5 sm:p-8"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--ink)] pb-3">
        <div className="flex items-center gap-2 font-typewriter text-xs font-bold uppercase tracking-[0.14em] text-[var(--red)]">
          <Scissors className="h-4 w-4" aria-hidden="true" />
          Coupon-réponse · À découper suivant les pointillés
        </div>
        <span className="font-typewriter text-xs font-bold text-[var(--ink-soft)]">
          {answeredCount}/{QUESTIONS.length} réponses
        </span>
      </div>

      <h2
        id="titre-test-classe"
        className="font-poster text-3xl uppercase text-[var(--ink)] sm:text-4xl"
      >
        Contrôle officiel de classe américaine
      </h2>
      <p className="mt-1 max-w-2xl text-sm text-[var(--ink-soft)]">
        Trois questions rapides pour savoir si vous méritez votre carte de
        presse à la rédaction de Dave, Peter et Steven.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {QUESTIONS.map((q) => (
          <fieldset
            key={q.id}
            className="border-2 border-[var(--ink)] bg-[var(--paper)] p-4"
          >
            <legend className="bg-[var(--yellow)] px-2 py-0.5 font-typewriter text-xs font-bold uppercase text-[var(--ink)] border border-[var(--ink)]">
              Question {q.id.replace("q", "")}
            </legend>
            <p className="mt-2 font-editorial text-base font-bold leading-snug text-[var(--ink)]">
              {q.prompt.replace(/^\d+\.\s*/, "")}
            </p>
            <div className="mt-3 space-y-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.tag;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt.tag }))
                    }
                    className={`w-full cursor-pointer border-2 px-3 py-2 text-left font-typewriter text-xs leading-snug transition-colors ${
                      selected
                        ? "border-[var(--ink)] bg-[var(--ink)] font-bold text-[var(--yellow)]"
                        : "border-[var(--ink)] bg-[var(--paper-card)] text-[var(--ink)] hover:bg-[var(--yellow)]"
                    }`}
                  >
                    <span className="mr-1.5 inline-block">
                      {selected ? "[×]" : "[ ]"}
                    </span>
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {verdict && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-2 border-[var(--ink)] bg-[var(--yellow)] p-5 shadow-[4px_4px_0_var(--ink)] sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span
              key={verdict.stamp}
              className="rubber-stamp animate-stamp bg-[var(--paper-card)] text-xl sm:text-2xl"
            >
              {verdict.stamp}
            </span>
            <h3 className="font-poster text-2xl uppercase text-[var(--ink)]">
              {verdict.title}
            </h3>
            <p className="max-w-2xl text-sm font-medium text-[var(--ink)]">
              {verdict.note}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="press-btn shrink-0 bg-[var(--paper-card)] px-4 py-2.5 text-xs text-[var(--ink)] hover:bg-[var(--paper)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </section>
  );
}
