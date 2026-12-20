import { notFound } from "next/navigation";
import { Desktop } from "@/components/os/Desktop";
import { CvDocument } from "@/components/CvDocument";
import { isLocale } from "@/lib/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main>
      {/* Screen readers and crawlers get the full CV as plain document
          structure; sighted visitors get the same content through the
          desktop windows. Non-interactive so hidden content adds no tab
          stops. */}
      <section className="sr-only">
        <CvDocument locale={lang} interactive={false} />
      </section>

      <Desktop locale={lang} />
    </main>
  );
}
