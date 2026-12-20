"use client";

import { getDictionary } from "@/lib/dictionary";
import type { Locale, Route } from "@/lib/i18n";
import { LOCALE_COOKIE, localePath, locales } from "@/lib/i18n";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

// The route being viewed, read from the address bar. French pages can be
// served at /fr/... or, by the middleware, at the unprefixed path.
function currentRoute(): Route {
  const path = window.location.pathname.replace(/^\/fr(?=\/|$)/, "");
  return path === "/cv" ? "/cv" : "/";
}

// Saves the choice in a cookie (so the unprefixed URLs keep serving it) and
// reloads the same page in the chosen language.
function switchTo(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
  window.location.assign(localePath(locale, currentRoute()));
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <div role="group" aria-label={dict.switchLanguage} className="flex shrink-0">
      {locales.map((option) => {
        const current = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={current}
            aria-label={getDictionary(option).languageName}
            data-track={`lang: ${option}`}
            onClick={current ? undefined : () => switchTo(option)}
            className={`flex h-6 w-8 items-center justify-center font-pixel text-[11px] font-bold uppercase text-[var(--color-ink)] focus-visible:outline-dotted focus-visible:outline-1 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--color-ink)] ${
              current ? "bevel-in" : "bevel-out active:shadow-[var(--shadow-in)]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
