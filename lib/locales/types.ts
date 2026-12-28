import { SITE_URL } from "@/lib/site";

export const SUPPORTED_LOCALES = ["es", "pt", "id"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALIZED_TOOL_SLUGS = [
  "ship-headcanon-generator",
  "couple-headcanon-generator",
  "relationship-headcanon-generator",
  "oc-headcanon-generator",
  "oc-questions-generator",
  "oc-backstory-generator",
  "random-headcanon-generator",
  "fluff-headcanon-generator",
  "angst-headcanon-generator",
  "au-prompt-generator",
] as const;

export type LocalizedToolSlug = (typeof LOCALIZED_TOOL_SLUGS)[number];

export type LocaleGeneratorMode = "character" | "relationship" | "oc";

export interface LocaleUiCopy {
  code: SupportedLocale;
  langTag: string;
  nativeName: string;
  shortLabel: string;
  homeLabel: string;
  freeBadge: string;
  modeLabels: Record<LocaleGeneratorMode, string>;
  firstLabel: Record<LocaleGeneratorMode, string>;
  secondLabel: string;
  fandomLabel: string;
  firstPlaceholder: Record<LocaleGeneratorMode, string>;
  secondPlaceholder: string;
  fandomPlaceholder: string;
  rollButton: string;
  aiUpsellButton: string;
  ideaPrefix: string;
  copyLabel: string;
  copiedLabel: string;
  savePngLabel: string;
  lockedTitle: string;
  lockedHints: [string, string, string];
  lockedCta: string;
  toolsSectionTitle: string;
  toolsSectionSubtitle: string;
  tipsSectionTitle: string;
  faqSectionTitle: string;
  moreToolsTitle: string;
  englishVersionLabel: string;
  cardBadge: Record<LocaleGeneratorMode, string>;
  sceneGuide?: {
    heading: string;
    intro: string;
    steps: { title: string; body: string }[];
    canonNoteTitle: string;
    canonNoteBody: string;
  };
}

export interface LocaleHomeConfig {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  generatorHeading: string;
  generatorSubheading: string;
  prompts: Record<LocaleGeneratorMode, string[]>;
  guideSections: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export interface LocaleToolConfig {
  slug: LocalizedToolSlug;
  mode: LocaleGeneratorMode;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  prompts: string[];
  tips: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export interface LocaleBundle {
  ui: LocaleUiCopy;
  home: LocaleHomeConfig;
  tools: Record<LocalizedToolSlug, LocaleToolConfig>;
}

export function isLocalizedToolSlug(slug: string): slug is LocalizedToolSlug {
  return (LOCALIZED_TOOL_SLUGS as readonly string[]).includes(slug);
}

export function getLocalePath(locale: SupportedLocale, slug?: LocalizedToolSlug): string {
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

export function getLocaleAlternates(enPath: string): Record<string, string> | undefined {
  const normalized = enPath === "/" ? "/" : enPath.startsWith("/") ? enPath : `/${enPath}`;
  if (normalized === "/") {
    return {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es`,
      pt: `${SITE_URL}/pt`,
      id: `${SITE_URL}/id`,
      "x-default": `${SITE_URL}/`,
    };
  }
  const slug = normalized.slice(1);
  if (!isLocalizedToolSlug(slug)) {
    return undefined;
  }
  return {
    en: `${SITE_URL}/${slug}`,
    es: `${SITE_URL}/es/${slug}`,
    pt: `${SITE_URL}/pt/${slug}`,
    id: `${SITE_URL}/id/${slug}`,
    "x-default": `${SITE_URL}/${slug}`,
  };
}
