import { profile } from "@/data/profile";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { tr } from "@/lib/i18n";

export function About({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <div className="space-y-3 p-4">
      <p>{tr(profile.about, locale)}</p>
      <ul className="space-y-1 font-mono text-xs text-[var(--color-ink-muted)]">
        <li>
          {dict.about.location}: {tr(profile.location, locale)}
        </li>
        <li>
          {dict.about.email}: {profile.email}
        </li>
        {profile.socials.map((social) => (
          <li key={social.label}>
            {social.href.startsWith("mailto:")
              ? dict.about.email
              : social.label.toLowerCase()}
            :{" "}
            <a
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="link"
            >
              {social.href.replace("mailto:", "").replace("https://", "")}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
