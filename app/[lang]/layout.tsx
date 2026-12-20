import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, Silkscreen } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { profile } from "@/data/profile";
import { Tracker } from "@/components/Tracker";
import { isLocale, localePath, locales, tr } from "@/lib/i18n";
import "../globals.css";

const pixel = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

// On Vercel the production URL is provided at build time; locally the links
// resolve against the dev server.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

type LayoutParams = { params: Promise<{ lang: string }> };

// Both locales are prerendered; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const siteTitle = `youssefOS - ${profile.name}, ${tr(profile.role, lang)}`;
  const description = tr(profile.tagline, lang);
  return {
    metadataBase: new URL(siteUrl),
    title: siteTitle,
    description,
    alternates: {
      canonical: localePath(lang, "/"),
      languages: {
        en: localePath("en", "/"),
        fr: localePath("fr", "/"),
        "x-default": "/",
      },
    },
    openGraph: {
      title: siteTitle,
      description,
      url: localePath(lang, "/"),
      siteName: "youssefOS",
      type: "website",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LayoutParams>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${pixel.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
        <Tracker />
      </body>
    </html>
  );
}
