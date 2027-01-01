import type { Metadata } from "next";
import { Anton } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/data/film";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s — La Classe américaine",
  },
  description:
    "Édition spéciale dédiée au Grand Détournement (1993) de Michel Hazanavicius et Dominique Mézerette : le flim entier, les répliques attestées, le documentaire et Derrick contre Superman.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description:
      "Attention ! Ce flim n'est pas un flim sur le cyclimse. Voir le flim entier, les répliques et les coulisses du Grand Détournement (1993).",
    images: [{ url: "/poster.jpg", alt: "Affiche La Classe américaine" }],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={anton.variable}>
      <body className="min-h-screen flex flex-col">
        <a href="#contenu" className="skip-link">
          Aller au contenu principal
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
