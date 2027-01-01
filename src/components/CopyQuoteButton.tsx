"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyQuoteButtonProps {
  text: string;
  attribution?: string;
}

export function CopyQuoteButton({ text, attribution }: CopyQuoteButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const payload = attribution ? `« ${text} » — ${attribution}` : `« ${text} »`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="press-btn bg-[var(--paper-card)] px-3.5 py-2 text-xs text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-white"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          Copié. Classe.
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copier la réplique
        </>
      )}
    </button>
  );
}
