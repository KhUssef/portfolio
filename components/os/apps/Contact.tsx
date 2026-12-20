import { profile } from "@/data/profile";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export function Contact({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <div className="space-y-4 p-4">
      <p>{dict.contact.intro}</p>
      <p className="bevel-field break-all px-3 py-2 font-mono text-sm">
        {profile.email}
      </p>
      <div className="flex flex-wrap gap-2">
        {profile.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="btn"
          >
            {social.href.startsWith("mailto:")
              ? dict.contact.sendMail
              : dict.contact.open(social.label)}
          </a>
        ))}
      </div>
    </div>
  );
}
