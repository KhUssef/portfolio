import Image from "next/image";
import type { Project } from "@/data/projects";
import { domainLabels } from "@/data/projects";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { tr } from "@/lib/i18n";
import { AppIcon, domainFill } from "@/components/os/icons";

export function ProjectView({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center gap-3">
        <AppIcon accent={domainFill[project.domain]} className="h-9 w-9 shrink-0" />
        <div>
          <h2 className="text-base font-bold">{tr(project.name, locale)}</h2>
          <p className="font-mono text-xs text-[var(--color-ink-muted)]">
            {domainLabels[project.domain][locale]} / {project.year}
          </p>
        </div>
      </div>

      <p>{tr(project.summary, locale)}</p>

      {project.screenshots?.map((shot) => (
        <figure key={shot.src} className="bevel-field p-1">
          <Image
            src={shot.src}
            alt={tr(shot.alt, locale)}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 640px) 100vw, 580px"
            className="w-full"
          />
        </figure>
      ))}

      <fieldset className="group-box px-3 pt-1 pb-3">
        <legend className="px-1 text-[11px] font-bold">{dict.project.highlights}</legend>
        <ul className="space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={tr(highlight, "en")}
              className="relative pl-4 before:absolute before:left-0 before:content-['-']"
            >
              {tr(highlight, locale)}
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset className="group-box px-3 pt-1 pb-3">
        <legend className="px-1 text-[11px] font-bold">{dict.project.stack}</legend>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-[var(--color-chrome-dark)] bg-[var(--color-chrome)] px-1.5 py-0.5 font-mono text-[11px]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="flex flex-wrap gap-2">
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            {dict.project.viewCode}
          </a>
        ) : null}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            {dict.project.liveDemo}
          </a>
        ) : null}
      </div>
    </div>
  );
}
