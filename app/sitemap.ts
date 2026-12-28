import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { FANDOM_HUBS } from "@/lib/fandom-hubs";
import { EXTENDED_CHARACTER_EXAMPLES } from "@/lib/fandom-characters";
import { WRITING_GUIDES } from "@/lib/guides";
import { STATIC_HEADCANON_EXAMPLES } from "@/lib/static-examples";
import { WRITING_TOOLS } from "@/lib/writing-tools";
import { SPECIALTY_GENERATORS } from "@/lib/specialty-generators";
import { GOJO_STUDY } from "@/lib/gojo-study";
import { RANDOM_HEADCANON_PATH } from "@/lib/random-headcanon";
import {
  getLocalePath,
  LOCALIZED_TOOL_SLUGS,
  SUPPORTED_LOCALES,
} from "@/lib/locales";

const SITE_SEO_REFRESH_DATE = "2026-12-12";
const EDITORIAL_UPDATE_DATE = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: EDITORIAL_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/fandoms`,
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const trustPages: MetadataRoute.Sitemap = [
    "/about",
    "/contact",
    "/pricing",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: ["/about", "/privacy", "/contact"].includes(path)
      ? EDITORIAL_UPDATE_DATE
      : path === "/pricing" ? "2026-12-13" : undefined,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  const keywordPages: MetadataRoute.Sitemap = [
    RANDOM_HEADCANON_PATH,
    "/random-character-generator",
    "/writing-prompt-generator",
    "/multiple-character-headcanon-generator",
    "/relationship-headcanon-generator",
    "/oc-headcanon-generator",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: path === "/relationship-headcanon-generator" ? EDITORIAL_UPDATE_DATE : SITE_SEO_REFRESH_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const fandomPages: MetadataRoute.Sitemap = [
    ...STATIC_HEADCANON_EXAMPLES.map((item) => ({
      url: `${SITE_URL}${item.shareUrl}`,
      lastModified: item.id === "gojo-jjk" ? GOJO_STUDY.updated : "2026-12-15",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...EXTENDED_CHARACTER_EXAMPLES.map((item) => ({
      url: `${SITE_URL}${item.shareUrl}`,
      lastModified: "2026-12-15",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const fandomHubs: MetadataRoute.Sitemap = FANDOM_HUBS.map((hub) => ({
    url: `${SITE_URL}/fandom/${hub.slug}`,
    lastModified: "2026-12-15",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/guides`,
      lastModified: WRITING_GUIDES.reduce((latest, guide) => guide.updated > latest ? guide.updated : latest, "2026-07-30"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...WRITING_GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: guide.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const specialtyPages: MetadataRoute.Sitemap = SPECIALTY_GENERATORS.map((tool) => ({
    url: `${SITE_URL}${tool.path}`,
    lastModified: SITE_SEO_REFRESH_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const localePages: MetadataRoute.Sitemap = SUPPORTED_LOCALES.flatMap((locale) => [
    {
      url: `${SITE_URL}${getLocalePath(locale)}`,
      lastModified: SITE_SEO_REFRESH_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    ...LOCALIZED_TOOL_SLUGS.map((slug) => ({
      url: `${SITE_URL}${getLocalePath(locale, slug)}`,
      lastModified: EDITORIAL_UPDATE_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]);

  return [
    ...staticPages,
    ...keywordPages,
    ...specialtyPages,
    ...localePages,
    ...fandomHubs,
    ...fandomPages,
    ...guidePages,
    ...WRITING_TOOLS.map(tool => ({
      url: `${SITE_URL}${tool.path}`,
      lastModified: SITE_SEO_REFRESH_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...trustPages,
  ];
}
