import { experience } from "@/data/experience";
import type { Locale } from "@/lib/i18n";
import { tr } from "@/lib/i18n";

export function Experience({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-4 p-4">
      {experience.map((job) => (
        <article key={`${job.company}-${tr(job.period, "en")}`}>
          <h2 className="text-sm font-bold">
            {tr(job.role, locale)} - {job.company}
          </h2>
          <p className="font-mono text-xs text-[var(--color-ink-muted)]">
            {tr(job.period, locale)}
          </p>
          <ul className="mt-2 space-y-2">
            {job.highlights.map((highlight) => (
              <li
                key={tr(highlight, "en")}
                className="relative pl-4 before:absolute before:left-0 before:content-['-']"
              >
                {tr(highlight, locale)}
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {job.tags.map((tag) => (
              <li
                key={tr(tag, "en")}
                className="border border-[var(--color-chrome-dark)] bg-[var(--color-chrome)] px-1.5 py-0.5 font-mono text-[11px]"
              >
                {tr(tag, locale)}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
