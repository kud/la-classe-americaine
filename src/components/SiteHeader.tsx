"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Film, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/film", label: "Le flim", key: "1" },
  { href: "/docu", label: "Le docu", key: "2" },
  { href: "/bonus", label: "Bonus", key: "3" },
  { href: "/download", label: "Télécharger", key: "4" },
  { href: "/about", label: "À propos", key: "5" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const match = NAV_ITEMS.find((item) => item.key === e.key);
      if (match) {
        router.push(match.href);
      } else if (e.key === "0") {
        router.push("/");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cinema-border)] bg-[#0c0c10]/95 backdrop-blur-sm">
      <div className="border-b border-[var(--cinema-border)] bg-[#14141b] px-4 py-1.5 text-center text-[11px] tracking-[0.14em] uppercase text-[var(--cinema-paper-muted)] font-code">
        <span className="text-[var(--cinema-yellow)] font-bold">
          Attention&thinsp;!
        </span>{" "}
        Ce flim n&apos;est pas un flim sur le cyclimse. Merci de votre
        compréhension.
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group inline-flex items-center gap-2.5 text-left"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[var(--cinema-yellow)] text-[var(--cinema-ink)] transition-transform group-hover:scale-105">
            <Film className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-poster text-lg tracking-wider uppercase text-[var(--cinema-paper)] sm:text-xl">
              La Classe américaine
            </span>
            <span className="font-code text-[10px] tracking-[0.18em] uppercase text-[var(--cinema-paper-muted)]">
              Le Grand Détournement · 1993
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--cinema-yellow)] text-[var(--cinema-ink)] font-semibold"
                    : "text-[var(--cinema-paper-muted)] hover:bg-[var(--cinema-surface-2)] hover:text-[var(--cinema-paper)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[var(--cinema-border)] bg-[var(--cinema-surface)] text-[var(--cinema-paper)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-[var(--cinema-border)] bg-[var(--cinema-surface)] px-4 py-3 md:hidden"
        >
          <ul className="grid gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-[var(--cinema-yellow)] text-[var(--cinema-ink)] font-semibold"
                        : "text-[var(--cinema-paper)] hover:bg-[var(--cinema-surface-2)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
