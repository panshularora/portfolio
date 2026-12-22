import { SiteFrame } from "@/components/SiteFrame";
import { person } from "@/lib/content";
import { Bricolage_Grotesque, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Used for canonical and social links. Change this if the site moves to its own domain.
const siteUrl = "https://portfolio-fawn-chi-cv05x5627c.vercel.app";

export const metadata: Metadata = {
  title: `${person.name} · ${person.role}`,
  description: person.sentence,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${person.name} · ${person.role}`,
    description: person.sentence,
    url: siteUrl,
    siteName: `${person.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} · ${person.role}`,
    description: person.sentence,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              nextjs-portal,
              [data-nextjs-dev-tools],
              #nextjs-dev-tools,
              #__next-build-watcher {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
                position: fixed !important;
                left: -99999px !important;
                top: -99999px !important;
                width: 0 !important;
                height: 0 !important;
                z-index: -9999 !important;
              }
            `,
          }}
        />
      </head>
      <body
        style={
          {
            "--display": display.style.fontFamily,
            "--serif": serif.style.fontFamily,
            "--mono": mono.style.fontFamily,
          } as React.CSSProperties
        }
      >
        <a className="skip" href="#content">
          Skip to main content
        </a>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
