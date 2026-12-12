import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import KeyboardNavigationProvider from "@/components/KeyboardNavigationProvider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollManager from "@/components/ScrollManager";

// Fonts are self-hosted (SIL OFL 1.1, licences beside each file) so the build
// never depends on fetching Google Fonts.

// Classic newspaper headline font
const oswald = localFont({
  src: [
    { path: "./fonts/oswald/oswald-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/oswald/oswald-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/oswald/oswald-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/oswald/oswald-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-oswald",
});

// Bold newspaper title font
const bebasNeue = localFont({
  src: "./fonts/bebas-neue/bebas-neue-latin-400-normal.woff2",
  variable: "--font-bebas",
  weight: "400",
});

// Heavy impact headlines
const anton = localFont({
  src: "./fonts/anton/anton-latin-400-normal.woff2",
  variable: "--font-anton",
  weight: "400",
});

// Strong condensed headlines
const fjallaOne = localFont({
  src: "./fonts/fjalla-one/fjalla-one-latin-400-normal.woff2",
  variable: "--font-fjalla",
  weight: "400",
});

// Elegant newspaper display font
const playfairDisplay = localFont({
  src: [
    { path: "./fonts/playfair-display/playfair-display-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/playfair-display/playfair-display-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/playfair-display/playfair-display-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/playfair-display/playfair-display-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-playfair",
});

// Traditional newspaper body text
const libreBaskerville = localFont({
  src: [
    { path: "./fonts/libre-baskerville/libre-baskerville-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/libre-baskerville/libre-baskerville-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-libre",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://laclasseamericaine.fr'),
  title: "La Classe Américaine - L'homme le plus classe du monde",
  description: "Découvrez La Classe Américaine, le chef-d'œuvre méconnu de Michel Hazanavicius avec les vrais doubleurs français des stars hollywoodiennes. Un film culte qui mélange humour et cinéma d'auteur.",
  keywords: ["La Classe Américaine", "Michel Hazanavicius", "film français", "comédie", "doublage", "cinéma", "George Abitbol", "Monde de merde"],
  authors: [{ name: "Michel Hazanavicius" }, { name: "Dominique Mézerette" }],
  creator: "Michel Hazanavicius",
  publisher: "La Classe Américaine",
  openGraph: {
    title: "La Classe Américaine - L'homme le plus classe du monde",
    description: "Le chef-d'œuvre méconnu de Michel Hazanavicius. Découvrez l'histoire de George Abitbol, l'homme le plus classe du monde.",
    url: "https://laclasseamericaine.fr",
    siteName: "La Classe Américaine",
    images: [
      {
        url: "/george_big.jpg",
        width: 1200,
        height: 630,
        alt: "La Classe Américaine - George Abitbol",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Classe Américaine - L'homme le plus classe du monde",
    description: "Le chef-d'œuvre méconnu de Michel Hazanavicius",
    images: ["/george_big.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${oswald.variable} ${bebasNeue.variable} ${anton.variable} ${fjallaOne.variable} ${playfairDisplay.variable} ${libreBaskerville.variable} font-sans antialiased bg-black text-white relative`}
        style={{ overflowX: 'hidden', maxWidth: '100vw', width: '100%' }}
      >
        {/* Skip to main content for keyboard navigation */}
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        
        {/* Scroll management */}
        <ScrollManager />
        
        {/* Main application */}
        <KeyboardNavigationProvider>
          <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
            <Navigation />
            <main className="flex-1 w-full max-w-full overflow-x-hidden">
              {children}
            </main>
            <Footer />
          </div>
        </KeyboardNavigationProvider>
      </body>
    </html>
  );
}
