import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/components/Navigation";
import { RandomHeadcanonTool } from "@/components/RandomHeadcanonTool";
import { RANDOM_HEADCANON_PATH } from "@/lib/random-headcanon";
import { getLocaleAlternates } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

const title = "Free Random Headcanon Generator (1 to 4 Characters, No Login)";
const description =
  "Draw a free random headcanon for 1 to 4 characters, ships, or OCs instantly. Enter your own names or roll blank templates with no account, AI, or credits needed.";
const url = `${SITE_URL}${RANDOM_HEADCANON_PATH}`;

const SAMPLE_PROMPTS = [
  {
    group: "Solo character habits (1 character)",
    ideas: [
      "Character A keeps a spare key in a jar of buttons and still forgets which button hides it whenever they are in a rush.",
      "Character A reads the last page of a borrowed book first just to make sure nobody dies before agreeing to start chapter one.",
      "Character A claims not to care about playlists, yet silently skips the same track every time it plays in the car.",
    ],
  },
  {
    group: "Ship, couple, or duo dynamics (2 characters)",
    ideas: [
      "Character A leaves half-finished tea mugs around the room, and Character B quietly collects them without ever bringing it up.",
      "Character A insists on giving directions from memory while Character B follows a map and waits to see how far they get.",
      "Character A always notices when Character B is tired first, because Character B stops arguing about small mistakes.",
    ],
  },
  {
    group: "Found family & chaotic groups (3 to 4 characters)",
    ideas: [
      "Character A starts a group argument over the worst snack in the pantry, Character B takes notes, and Character C eats the disputed snack mid-debate.",
      "Character A loses the shared umbrella, Character B buys an identical replacement to hide the evidence, and Character C still spots the missing scratch.",
    ],
  },
];

const FAQS = [
  {
    q: "Is this random headcanon generator completely free with no sign-in?",
    a: "Yes. You can roll unlimited template headcanons for one to four characters right in your browser without creating an account or spending credits.",
  },
  {
    q: "How is this different from the AI Headcanon Generator on the homepage?",
    a: "This page draws from a curated bank of original writing templates and inserts your character names instantly. The homepage AI generator writes five custom ideas tailored to a specific fandom, relationship dynamic, tone, and scene.",
  },
  {
    q: "Can I use random headcanons for ships, OCs, and tabletop characters?",
    a: "Yes. Switch the cast size to 2 characters for couples, ships, friends, or rivals, or use 3 to 4 characters for found-family squads, D&D parties, and roleplay groups.",
  },
  {
    q: "How do I save favorite rolls for later?",
    a: "Click Save on any prompt you like. Your saved list is stored locally in your browser and can be exported as a plain text file anytime.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
    languages: getLocaleAlternates(RANDOM_HEADCANON_PATH),
  },
  openGraph: {
    title,
    description,
    url,
    siteName: "Headcanon Generator",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/web-app-manifest-512x512.png`,
        width: 512,
        height: 512,
        alt: "Free random headcanon generator",
      },
    ],
  },
};

export default function RandomHeadcanonGeneratorPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Random Headcanon Generator",
      description,
      url,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Random Headcanon Generator", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <>
      <Navigation />
      <main className="text-slate-900 dark:text-slate-100">
        <JsonLd data={schemas} />
        <RandomHeadcanonTool />

        <section className="border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
            <h2 className="text-xl font-semibold">From a small detail to a scene</h2>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
              Keep the part that makes you curious. Maybe someone recognizes the handwriting on a note, or knows which door a key opens. Decide what they do with that knowledge, who notices the habit first, and whether the character denies it.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
              These short prompts come from a fixed set of original templates. A name fills a role in the prompt; it does not look up the character or the original story, which makes it fast for both fandom characters and original characters (OCs).
            </p>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
            <h2 className="text-xl font-semibold">Sample random headcanon prompts</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Examples of how single-character, duo, and group prompts spark quick fanfiction or roleplay scenes:
            </p>
            <div className="mt-6 space-y-6">
              {SAMPLE_PROMPTS.map((section) => (
                <div key={section.group}>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                    {section.group}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {section.ideas.map((idea) => (
                      <li key={idea}>{idea}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
            <h2 className="text-xl font-semibold">Frequently asked questions</h2>
            <div className="mt-5 space-y-5">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-50">{faq.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                Keep exploring free &amp; AI writing tools
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link href="/oc-questions-generator" className="inline-flex min-h-11 items-center font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  Free OC Questions Generator
                </Link>
                <Link href="/headcanon-template" className="inline-flex min-h-11 items-center font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  Free Headcanon Template
                </Link>
                <Link href="/random-trope-generator" className="inline-flex min-h-11 items-center font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  Free Random Trope Generator
                </Link>
                <Link href="/relationship-headcanon-generator" className="inline-flex min-h-11 items-center font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  Relationship &amp; Ship Generator
                </Link>
                <Link href="/guides/headcanon-generator-prompts" prefetch={false} className="inline-flex min-h-11 items-center font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  See ideas for your next draft
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
