import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Space_Grotesk, Space_Mono } from "next/font/google";

import "./globals.css";
import { site, SITE_URL } from "@/content/site";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ScrollProgress } from "@/components/providers/scroll-progress";
import { Cursor } from "@/components/providers/cursor";
import { Interactions } from "@/components/providers/interactions";

// Field Notes typography: text = Space Grotesk, labels = Space Mono, display =
// Instrument Serif. globals.css --font-sans / --font-mono / --font-serif point
// at these CSS variables.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * Runs before first paint so the stored theme applies with no flash. Night is
 * the designed default; a visitor's explicit choice is kept in localStorage.
 * Kept tiny and dependency-free on purpose.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){var d=document.documentElement;d.classList.remove("dark");d.classList.add("light");}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "Prazwal Ratti",
    "Web3 developer",
    "Backend developer",
    "Rust",
    "Solidity",
    "TypeScript",
    "DeFi",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${site.name} · ${site.role}`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.tagline,
  },
};

export const viewport: Viewport = {
  // ThemeToggle keeps this in step with the active theme after load
  themeColor: "#0b0c0f",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} ${instrumentSerif.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-glow"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <LenisProvider>{children}</LenisProvider>
        <Cursor />
        <Interactions />
      </body>
    </html>
  );
}
