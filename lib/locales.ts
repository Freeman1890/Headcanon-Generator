import { ES_BUNDLE } from "./locales/es";
import { ID_BUNDLE } from "./locales/id";
import { PT_BUNDLE } from "./locales/pt";
import type {
  LocaleBundle,
  LocalizedToolSlug,
  SupportedLocale,
} from "./locales/types";

export * from "./locales/types";

export const LOCALE_BUNDLES: Record<SupportedLocale, LocaleBundle> = {
  es: ES_BUNDLE,
  pt: PT_BUNDLE,
  id: ID_BUNDLE,
};

export function getLocaleBundle(locale: SupportedLocale): LocaleBundle {
  return LOCALE_BUNDLES[locale];
}

export function getLocaleTool(locale: SupportedLocale, slug: LocalizedToolSlug) {
  return LOCALE_BUNDLES[locale].tools[slug];
}

export function formatLocalizedPrompt(
  template: string,
  first: string,
  second?: string
): string {
  return template
    .replaceAll("{a}", first)
    .replaceAll("{b}", second || "Character B");
}

export function rollLocalizedIdeas(
  templates: readonly string[],
  first: string,
  second?: string,
  avoid: readonly string[] = []
): { ideas: [string, string]; picked: [string, string] } {
  const pool = templates.filter((item) => !avoid.includes(item));
  const source = pool.length >= 2 ? pool : [...templates];
  const shuffled = [...source];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const firstTemplate = shuffled[0] ?? templates[0] ?? "{a}";
  const secondTemplate = shuffled[1] ?? templates[1] ?? firstTemplate;
  return {
    ideas: [
      formatLocalizedPrompt(firstTemplate, first, second),
      formatLocalizedPrompt(secondTemplate, first, second),
    ],
    picked: [firstTemplate, secondTemplate],
  };
}
