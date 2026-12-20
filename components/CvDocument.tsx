import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { education, certifications } from "@/data/education";
import { domainLabels } from "@/data/projects";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { tr } from "@/lib/i18n";

type CvDocumentProps = {
  locale: Locale;
  // When false, contact and repo references render as plain text instead of
  // anchors. Used by the visually hidden copy on the desktop page so hidden
  // content adds no keyboard tab stops.
  interactive?: boolean;
};

function Reference({
  href,
  label,
  interactive,
}: {
  href: string;
  label: string;
  interactive: boolean;
}) {
  if (!interactive) {
    return <span>{label}</span>;
  }
  return (
    <a href={href} className="link">
      {label}
    </a>
  );
}

// The full CV as one semantic document, rendered from data/. Shown visually
// on /cv and exposed to screen readers and crawlers on the desktop page.
export function CvDocument({ locale, interactive = true }: CvDocumentProps) {
  const dict = getDictionary(locale);
  return (
    <article className="space-y-8">
      <header>
        <h1 className="font-pixel text-2xl font-bold sm:text-3xl">
          {profile.name}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          {tr(profile.role, locale)} - {tr(profile.location, locale)}
        </p>
        <p className="mt-4">{tr(profile.tagline, locale)}</p>
        <p className="mt-2">{tr(profile.about, locale)}</p>
        <p className="mt-2 italic">{tr(profile.availability, locale)}</p>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
          <Reference
            href={`mailto:${profile.email}`}
            label={profile.email}
            interactive={interactive}
          />
          <Reference
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            label={profile.phone}
            interactive={interactive}
          />
          <Reference
            href={profile.website}
            label={profile.website.replace("https://", "")}
            interactive={interactive}
          />
          {profile.socials
            .filter((social) => !social.href.startsWith("mailto:"))
            .map((social) => (
              <Reference
                key={social.label}
                href={social.href}
                label={social.href.replace("https://", "")}
                interactive={interactive}
              />
            ))}
        </p>
      </header>

      <section>
        <h2 className="border-b border-[var(--color-chrome-dark)] pb-1 font-pixel text-base font-bold">
          {dict.cv.experience}
        </h2>
        <div className="mt-4 space-y-6">
          {experience.map((job) => (
            <article key={`${job.company}-${tr(job.period, "en")}`}>
              <h3 className="font-bold">
                {tr(job.role, locale)}, {job.company}{" "}
                <span className="font-normal text-[var(--color-ink-muted)]">
                  ({tr(job.period, locale)})
                </span>
              </h3>
              <ul className="mt-2 space-y-1">
                {job.highlights.map((highlight) => (
                  <li
                    key={tr(highlight, "en")}
                    className="relative pl-4 before:absolute before:left-0 before:content-['-']"
                  >
                    {tr(highlight, locale)}
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-mono text-xs text-[var(--color-ink-muted)]">
                {job.tags.map((tag) => tr(tag, locale)).join(", ")}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="border-b border-[var(--color-chrome-dark)] pb-1 font-pixel text-base font-bold">
          {dict.cv.projects}
        </h2>
        <div className="mt-4 space-y-6">
          {projects.map((project) => (
            <article key={project.slug}>
              <h3 className="font-bold">
                {tr(project.name, locale)}{" "}
                <span className="font-normal text-[var(--color-ink-muted)]">
                  ({domainLabels[project.domain][locale]}, {project.year})
                </span>
              </h3>
              <p className="mt-1">{tr(project.summary, locale)}</p>
              <ul className="mt-2 space-y-1">
                {project.highlights.map((highlight) => (
                  <li
                    key={tr(highlight, "en")}
                    className="relative pl-4 before:absolute before:left-0 before:content-['-']"
                  >
                    {tr(highlight, locale)}
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-mono text-xs text-[var(--color-ink-muted)]">
                {project.tags.join(", ")}
              </p>
              {project.repo ? (
                <p className="mt-1 font-mono text-xs">
                  {dict.cv.code}{" "}
                  <Reference
                    href={project.repo}
                    label={project.repo.replace("https://", "")}
                    interactive={interactive}
                  />
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="border-b border-[var(--color-chrome-dark)] pb-1 font-pixel text-base font-bold">
          {dict.cv.skills}
        </h2>
        <dl className="mt-4 space-y-2">
          {skills.map((group) => (
            <div key={group.id} className="sm:flex sm:gap-2">
              <dt className="shrink-0 font-bold sm:w-40">{tr(group.category, locale)}</dt>
              <dd>{group.items.map((item) => tr(item, locale)).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="border-b border-[var(--color-chrome-dark)] pb-1 font-pixel text-base font-bold">
          {dict.cv.education}
        </h2>
        <div className="mt-4 space-y-3">
          {education.map((entry) => (
            <article key={tr(entry.school, "en")}>
              <h3 className="font-bold">
                {tr(entry.school, locale)}
                {entry.period ? (
                  <span className="font-normal text-[var(--color-ink-muted)]">
                    {" "}
                    ({tr(entry.period, locale)})
                  </span>
                ) : null}
              </h3>
              <p>{tr(entry.degree, locale)}</p>
            </article>
          ))}
        </div>
        <ul className="mt-4 space-y-1">
          {certifications.map((certification) => (
            <li
              key={tr(certification, "en")}
              className="relative pl-4 before:absolute before:left-0 before:content-['-']"
            >
              {tr(certification, locale)}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
