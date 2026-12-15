import Link from "next/link";
import { getLocaleBundle, getLocalePath, LOCALIZED_TOOL_SLUGS, type LocalizedToolSlug, type SupportedLocale } from "@/lib/locales";
import { languageLinks, localizedNav } from "@/lib/locales/navigation";

export function LocaleFooter({ locale, slug }: { locale: SupportedLocale; slug?: LocalizedToolSlug }) {
  const text = localizedNav[locale];
  const bundle = getLocaleBundle(locale);
  const current = getLocalePath(locale, slug);
  const info = ["fandoms", "guides", "about", "pricing", "contact", "privacy", "terms"] as const;
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <Link prefetch={false} href={getLocalePath(locale)} className="text-lg font-semibold text-slate-900 dark:text-slate-50">Headcanon Generator</Link>
            <p>{text.note}</p>
            <p>{text.model}</p>
          </div>
          <div>
            <p className="mb-3 font-semibold">{text.tools}</p>
            <ul className="space-y-2">
              {LOCALIZED_TOOL_SLUGS.map(key => <li key={key}><Link prefetch={false} className="hover:underline" href={getLocalePath(locale, key)}>{bundle.tools[key].title}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold">{text.info}</p>
            <ul className="space-y-2">
              {info.map(key => <li key={key}><Link className="hover:underline" href={"/" + key} hrefLang="en">{text[key]}</Link></li>)}
            </ul>
          </div>
        </div>
        <details className="footer-languages"><summary>{text.language}</summary><nav aria-label={text.language} className="mt-8 flex flex-wrap gap-5 border-t border-slate-200 pt-6 dark:border-slate-800">
          {languageLinks(current).map(link => (
            <Link prefetch={false} key={link.href} href={link.href} lang={link.lang} hrefLang={link.lang} className="hover:underline" aria-current={link.href === current ? "page" : undefined}>{link.title}</Link>
          ))}
        </nav></details>
      </div>
    </footer>
  );
}
