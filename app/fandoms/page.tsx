import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/components/Navigation";
import { EXTENDED_CHARACTER_EXAMPLES } from "@/lib/fandom-characters";
import { FANDOM_HUBS } from "@/lib/fandom-hubs";
import { SITE_URL } from "@/lib/site";
import { STATIC_HEADCANON_EXAMPLES } from "@/lib/static-examples";

const PAGE_URL = `${SITE_URL}/fandoms`;

export const metadata: Metadata = {
  title: "Fandom Headcanon Directory: 28 Anime, Game & Book Hubs | Headcanon Generator",
  description:
    "Browse 28 fandom headcanon hubs and 30 character and ship pages across Anime, RPGs, Books, and TV. Roll free instant prompts and export 4:5 PNG share cards.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Fandom Headcanon Directory: 28 Anime, Game & Book Hubs",
    description:
      "Browse 28 fandom headcanon hubs and 30 character and ship pages across Anime, Games, Books, and TV.",
    url: PAGE_URL,
    siteName: "Headcanon Generator",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/web-app-manifest-512x512.png`,
        width: 512,
        height: 512,
        alt: "Fandom Headcanon Directory",
      },
    ],
  },
};

const GROUPS: { key: "anime" | "games" | "books-tv"; title: string; subtitle: string }[] = [
  {
    key: "anime",
    title: "Anime & Manga Fandoms",
    subtitle: "Mission downtime, training habits, team dynamics, and ship ideas for popular anime casts.",
  },
  {
    key: "games",
    title: "Video Games & RPG Fandoms",
    subtitle: "Campfire banter, party quirks, boss aftermath, and lore-friendly headcanons for game casts.",
  },
  {
    key: "books-tv",
    title: "Books, TV & Animation Fandoms",
    subtitle: "Common rooms, found family chaos, court intrigue, and character moments across books and shows.",
  },
];

export default function FandomsDirectoryPage() {
  const allCharacters = [...STATIC_HEADCANON_EXAMPLES, ...EXTENDED_CHARACTER_EXAMPLES];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Fandom Headcanon Directory",
      description:
        "Directory of 28 fandom headcanon hubs and 30 character and ship writing pages.",
      url: PAGE_URL,
      isPartOf: { "@type": "WebSite", name: "Headcanon Generator", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Fandoms", item: PAGE_URL },
      ],
    },
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <JsonLd data={schemas} />

        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <nav className="mb-5 text-sm text-slate-500" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-indigo-600 hover:underline">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <span>Fandoms</span>
            </nav>
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {FANDOM_HUBS.length} fandom hubs · {allCharacters.length} character &amp; ship pages
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
              Fandom Headcanon Directory
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Pick a fandom hub for curated writing angles, scene starters, and a prefilled free instant generator, or open a dedicated character or ship page below.
            </p>
          </div>
        </section>

        {GROUPS.map((group) => {
          const hubs = FANDOM_HUBS.filter((hub) => (hub.category ?? "anime") === group.key);
          return (
            <section
              key={group.key}
              className="border-b border-slate-200 py-14 dark:border-slate-800"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  {group.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                  {group.subtitle}
                </p>
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {hubs.map((hub) => (
                    <article
                      key={hub.slug}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                    >
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                          <Link
                            href={`/fandom/${hub.slug}`}
                            prefetch={false}
                            className="hover:text-indigo-600 dark:hover:text-indigo-400"
                          >
                            {hub.name}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {hub.description}
                        </p>
                      </div>
                      <Link
                        href={`/fandom/${hub.slug}`}
                        prefetch={false}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Open {hub.name} hub
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <section className="py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Featured Character &amp; Ship Headcanon Pages
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Deep-dive character studies, ship dynamics, scene starters, and prefilled instant generators.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allCharacters.map((item) => (
                <Link
                  key={item.id}
                  href={item.shareUrl}
                  prefetch={false}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-50">
                      {item.characterName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.workName}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
