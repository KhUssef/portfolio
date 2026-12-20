// Locales the site is published in. English is served at the unprefixed
// paths (/ and /cv), French under /fr. The middleware serves the unprefixed
// paths in the visitor's language: the saved choice (LOCALE_COOKIE) first,
// then the browser's Accept-Language preference.
export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Set by the language switch; read by the middleware.
export const LOCALE_COOKIE = "lang";

// A piece of copy written in every locale.
export type Localized = Record<Locale, string>;

// Copy in data/: a plain string reads the same in every locale (names,
// technologies), a Localized object carries one version per locale.
export type Text = string | Localized;

export function tr(text: Text, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale);
}

// The site's routes, independent of locale.
export type Route = "/" | "/cv";

// Public URL of a route in a locale: English unprefixed, French under /fr.
export function localePath(locale: Locale, route: Route): string {
  if (locale === defaultLocale) return route;
  return route === "/" ? `/${locale}` : `/${locale}${route}`;
}

// Picks the supported locale the browser ranks highest in its
// Accept-Language header (by q-value, then order), or the default.
export function preferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  let best: { locale: Locale; q: number } | null = null;
  for (const part of acceptLanguage.split(",")) {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    const base = tag.split("-")[0];
    if (!isLocale(base)) continue;
    const qParam = params.find((param) => param.trim().startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
    if (Number.isNaN(q) || q <= 0) continue;
    if (best === null || q > best.q) best = { locale: base, q };
  }
  return best?.locale ?? defaultLocale;
}
