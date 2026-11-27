import type { Metadata, Viewport } from "next";
import { Sofia_Sans_Extra_Condensed, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { GlossaryProvider } from "@/components/glosario/GlossaryProvider";

const sofia = Sofia_Sans_Extra_Condensed({
  variable: "--font-sofia",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "El peso de la mochila · Alerta Roja",
    template: "%s · El peso de la mochila",
  },
  description:
    "Investigación periodística de Alerta Roja sobre el servicio de delivery en Cochabamba, Bolivia: sobreprecios, gastos y condiciones detrás de cada entrega.",
  icons: { icon: "/logo/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#000307",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-BO"
      className={`${sofia.variable} ${newsreader.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="etiqueta sr-only z-[60] bg-rojo px-4 py-3 text-noche focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Saltar al contenido
        </a>
        <SmoothScroll />
        <GlossaryProvider>
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </GlossaryProvider>
      </body>
    </html>
  );
}
