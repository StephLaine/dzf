import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Direction des Zones Franches (DZF) – République d’Haïti",
    template: "%s – Direction des Zones Franches",
  },
  description:
    "Site officiel de la Direction des Zones Franches (DZF), institution rattachée au Ministère du Commerce et de l’Industrie d’Haïti.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        {/* Must be the first focusable element on every page (WCAG 2.4.1). */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-focus focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Aller au contenu principal
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
