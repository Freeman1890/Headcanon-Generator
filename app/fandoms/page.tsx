import type { Metadata } from "next";
import { ReadingRoom } from "@/components/ReadingRoom";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/components/Navigation";
import { EXTENDED_CHARACTER_EXAMPLES } from "@/lib/fandom-characters";
import { FANDOM_HUBS } from "@/lib/fandom-hubs";
import { SITE_URL } from "@/lib/site";
import { STATIC_HEADCANON_EXAMPLES } from "@/lib/static-examples";

const PAGE_URL = `${SITE_URL}/fandoms`;

export const metadata: Metadata = {
  title: "Fandom Headcanons by Character & Ship | Headcanon Generator",
  description:
    "Browse 28 fandom headcanon hubs and 30 character and ship pages across Anime, RPGs, Books, and TV. Roll free instant prompts and export 4:5 PNG share cards.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Browse Headcanons by Fandom",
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
        alt: "Browse Headcanons by Fandom",
      },
    ],
  },
};

export default function FandomsDirectoryPage() {
  const allCharacters = [...STATIC_HEADCANON_EXAMPLES, ...EXTENDED_CHARACTER_EXAMPLES];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Browse Headcanons by Fandom",
      description:
        "Directory of 28 fandom headcanon hubs and 30 character and ship writing pages.",
      url: PAGE_URL,
      hasPart: [...FANDOM_HUBS.map(h=>({ "@type":"CollectionPage",name:h.name,url:SITE_URL+"/fandom/"+h.slug})),...allCharacters.map(c=>({"@type":"Article",name:c.metaTitle,url:SITE_URL+c.shareUrl}))],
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
      <JsonLd data={schemas} />
      <ReadingRoom catalog={FANDOM_HUBS.map(h=>({slug:h.slug,category:h.category||'anime'}))}/>
      <Footer />
    </>
  );
}
