import { profile } from "@/data/profile";
import type { OpenWindow } from "@/components/os/types";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { tr } from "@/lib/i18n";

export function Welcome({ open, locale }: { open: OpenWindow; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <div className="space-y-3 p-4">
      <p className="font-mono text-xs text-[var(--color-ink-muted)]">
        {dict.welcome.greeting}
      </p>
      <p>
        <strong>{profile.name}</strong>. {tr(profile.role, locale)},{" "}
        {tr(profile.location, locale)}.
      </p>
      <p>{tr(profile.tagline, locale)}</p>
      <p>
        {dict.welcome.startWith}{" "}
        <button
          type="button"
          onClick={() => open("projects")}
          className="link"
        >
          {dict.windows.projects}
        </button>{" "}
        {dict.welcome.onDesktop}{" "}
        <button type="button" onClick={() => open("about")} className="link">
          {dict.windows.about}
        </button>
        . {dict.welcome.dragHint}
      </p>
    </div>
  );
}
