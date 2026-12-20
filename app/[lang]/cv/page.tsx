import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { CvDocument } from "@/components/CvDocument";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localePath, tr } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.meta.cvTitle} - ${profile.name}, ${tr(profile.role, lang)}`,
    description: tr(profile.tagline, lang),
    alternates: {
      canonical: localePath(lang, "/cv"),
      languages: {
        en: localePath("en", "/cv"),
        fr: localePath("fr", "/cv"),
        "x-default": "/cv",
      },
    },
  };
}

// The CV as a plain scrollable document: the same data as the desktop
// windows, for readers who want to skim or print instead of exploring.
export default async function CvPage({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main className="min-h-dvh px-3 py-6 sm:px-6 sm:py-10 print:bg-white print:p-0">
      <div className="bevel-out mx-auto max-w-3xl p-1 print:max-w-none print:bg-white print:p-0 print:shadow-none">
        <header className="titlebar-active flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 py-1 print:hidden">
          <span className="truncate text-[13px] font-bold text-white">
            {dict.cv.windowTitle} - {profile.name}
          </span>
          <span className="flex shrink-0 items-center gap-3">
            <a
              href={dict.cv.pdfHref}
              className="text-[13px] text-white underline underline-offset-2"
            >
              {dict.cv.downloadPdf}
            </a>
            <Link
              href={localePath(lang, "/")}
              className="text-[13px] text-white underline underline-offset-2"
            >
              {dict.cv.backToDesktop}
            </Link>
            <LanguageSwitch locale={lang} />
          </span>
        </header>
        <div className="bevel-field mt-1 p-5 text-[13px] leading-relaxed sm:p-10 print:mt-0 print:p-0 print:shadow-none">
          <CvDocument locale={lang} />
        </div>
      </div>
    </main>
  );
}
