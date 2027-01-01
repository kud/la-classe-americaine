"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyQuoteButtonProps {
  text: string;
  attribution?: string;
}

export function CopyQuoteButton({ text, attribution }: CopyQuoteButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!navigator.clipboard) return;
    const payload = attribution ? `« ${text} » — ${attribution}` : `« ${text} »`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface-2)] px-3.5 py-2 text-sm font-medium text-[var(--cinema-paper)] transition-colors hover:border-[var(--cinema-yellow)] hover:text-[var(--cinema-yellow)]"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--cinema-yellow)]" aria-hidden="true" />
          Copié&thinsp;!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copier la réplique
        </>
      )}
    </button>
  );
}
