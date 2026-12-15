import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CharacterShelf } from "@/components/ReadingRoom";
import { IdeaActions } from "@/components/IdeaActions";
import { shelfIdea } from "@/lib/reading";
import { EmbeddedInstantGenerator } from "@/components/EmbeddedInstantGenerator";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { EXTENDED_CHARACTER_EXAMPLES } from "@/lib/fandom-characters";
import { STATIC_HEADCANON_EXAMPLES } from "@/lib/static-examples";
import { SITE_URL } from "@/lib/site";
import { GojoStudy } from "@/components/GojoStudy";
import { GOJO_STUDY } from "@/lib/gojo-study";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

export const runtime = "edge";
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ "fandom-slug": string; "character-slug": string }>;
}

const ALL_CHARACTER_EXAMPLES = [
  ...STATIC_HEADCANON_EXAMPLES,
  ...EXTENDED_CHARACTER_EXAMPLES,
];

function findExample(fandomSlug: string, characterSlug: string) {
  const expectedPath = `/fandom/${fandomSlug}/${characterSlug}`;
  return ALL_CHARACTER_EXAMPLES.find((ex) => ex.shareUrl === expectedPath);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { "fandom-slug": fandomSlug, "character-slug": characterSlug } =
    await params;
  const match = findExample(fandomSlug, characterSlug);

  if (!match) {
    return {
      title: "Headcanon not found | Headcanon Generator",
    };
  }

  const url = `${SITE_URL}${match.shareUrl}`;

  return {
    title: match.metaTitle,
    description: match.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: match.metaTitle,
      description: match.metaDescription,
      url,
      siteName: "Headcanon Generator",
      type: "article",
      images: [{ url: `${SITE_URL}/web-app-manifest-512x512.png`, width: 512, height: 512, alt: `${match.characterName} headcanons` }],
      ...(match.id === "gojo-jjk" ? { modifiedTime: GOJO_STUDY.updated } : {}),
    },
  };
}

export default async function FandomCharacterPage({ params }: PageProps) {
  const { "fandom-slug": fandomSlug, "character-slug": characterSlug } =
    await params;
  const match = findExample(fandomSlug, characterSlug);

  if (!match) {
    notFound();
  }

  const pageUrl = `${SITE_URL}${match.shareUrl}`;
  const fandomUrl = `${SITE_URL}/fandom/${fandomSlug}`;
  const generatorHref = `/?character=${encodeURIComponent(match.characterName)}&fandom=${encodeURIComponent(match.workName ?? "")}#generator`;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: match.metaTitle,
      description: match.metaDescription,
      url: pageUrl,
      ...(match.id === "gojo-jjk" ? { dateModified: GOJO_STUDY.updated, citation: GOJO_STUDY.sources.map(source => source.href) } : {}),
      author: { "@type": "Organization", name: "Headcanon Generator", url: SITE_URL },
      publisher: { "@type": "Organization", name: "Headcanon Generator", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Fandoms", item: `${SITE_URL}/fandoms` },
        { "@type": "ListItem", position: 3, name: match.workName, item: fandomUrl },
        { "@type": "ListItem", position: 4, name: match.characterName, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: match.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  if (match.id === "gojo-jjk") return <GojoStudy schemas={schemas} />;

  const isShip = "isShip" in match && Boolean(match.isShip);
  const secondCharacter =
    "secondCharacter" in match && typeof match.secondCharacter === "string"
      ? match.secondCharacter
      : undefined;
  const firstCharacter = isShip
    ? match.characterName.split("&")[0]?.trim() || match.characterName
    : match.characterName;
  const siblingExamples = ALL_CHARACTER_EXAMPLES.filter(
    (ex) => ex.workName === match.workName && ex.shareUrl !== match.shareUrl
  );

  return (
    <>
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <JsonLd data={schemas} />
        <div className="character-article">
          <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-indigo-600 hover:underline">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/fandoms" className="hover:text-indigo-600 hover:underline">Fandoms</Link>
            <span aria-hidden="true"> / </span>
            <Link href={`/fandom/${fandomSlug}`} prefetch={false} className="hover:text-indigo-600 hover:underline">{match.workName}</Link>
            <span aria-hidden="true"> / </span>
            <span>{match.characterName}</span>
          </nav>
        <header>
          <h1>{match.characterName} headcanons</h1>
          <p>{match.workName} · Fan interpretations</p>
        </header>
        <CharacterShelf id={characterSlug}/>
        <Card>
          <CardHeader><h2 id="reading-notes">A closer look at {match.characterName}</h2></CardHeader>
          <CardContent>
            <p className="mb-5 leading-relaxed text-slate-600 dark:text-slate-400">
              {match.summary}
            </p>
            <p className="whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300">
              {match.content}
            </p><IdeaActions idea={{...shelfIdea(characterSlug,0),text:match.content,tone:"any"}}/>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              Why it fits
            </h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.whyItFits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              More headcanon ideas
            </h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.moreIdeas.map((item) => (
                <li key={item}>{item}<IdeaActions idea={{...shelfIdea(characterSlug,0),text:item,tone:"any"}}/></li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              Scene ideas
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.sceneIdeas.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              Writer notes
            </h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.writerNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              Writing prompts
            </h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.prompts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <h2 className="font-semibold leading-none tracking-tight">
              FAQ
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {match.faqs.map((item) => (
                <section key={item.q}>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                    {item.q}
                  </h3>
                  <p className="mt-1">{item.a}</p>
                </section>
              ))}
            </div>
          </CardContent>
        </Card>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <Link href={generatorHref} rel="nofollow" prefetch={false} className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              Generate another idea for {match.characterName}
            </Link>
            <Link href={`/fandom/${fandomSlug}`} prefetch={false} className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              Browse {match.workName} ideas
            </Link>
            <Link href="/fandoms" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              All fandom hubs
            </Link>
            <Link href="/guides/how-to-write-a-character-headcanon" prefetch={false} className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
              Read the character writing guide
            </Link>
          </div>

          {siblingExamples.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <h2 className="font-semibold leading-none tracking-tight">
                  More {match.workName} characters &amp; ships
                </h2>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3 text-sm">
                  {siblingExamples.map((sibling) => (
                    <Link
                      key={sibling.id}
                      href={sibling.shareUrl}
                      prefetch={false}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-medium text-indigo-600 hover:border-indigo-300 hover:underline dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400"
                    >
                      {sibling.characterName} headcanons
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <EmbeddedInstantGenerator
          mode={isShip ? "relationship" : "character"}
          defaultFirst={firstCharacter}
          defaultSecond={secondCharacter}
          defaultFandom={match.workName}
          defaultDynamic={isShip ? "romance" : "any"}
          heading={`Generate more ${match.characterName} headcanons for free`}
          subheading={`Roll instant ${match.workName} ideas and save 4:5 PNG share cards with zero login.`}
        />
      </main>
      <Footer />
    </>
  );
}
