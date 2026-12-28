import { DEEP_WRITING_GUIDES, type InputRecipe } from "./deep-guides";
import { EDITORIAL_WRITING_GUIDES } from "./editorial-guides";

export interface WritingGuide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  published: string;
  updated: string;
  diagram?: { src: string; alt: string; caption: string };
  sections: {
    id?: string;
    title: string;
    paragraphs: string[];
    items?: string[];
    steps?: string[];
    example?: { input: string; draft: string; problem: string; revised: string; scene: string[]; reason: string };
    exampleNote?: string;
    table?: { caption: string; columns: string[]; rows: string[][]; downloadFilename?: string };
    recipes?: InputRecipe[];
    canonBoundary?: { version: string; knownDetail: string; avoid: string; recipe: InputRecipe };
    links?: { href: string; label: string }[];
    comparison?: { term: string; meaning: string; example: string }[];
    reference?: { label: string; href: string; note: string };
  }[];
  faqs: { id?: string; q: string; a: string; link?: { href: string; label: string } }[];
  relatedLinks: { href: string; label: string }[];
}

export const WRITING_GUIDES: WritingGuide[] = [
  {
    slug: "what-is-a-headcanon",
    title: "What Is a Headcanon?",
    description:
      "Learn what a headcanon is and how to use one in fanfiction. Follow a short example from an unspoken character motive to a scene.",
    intro:
      "A headcanon is a fan's idea about a character or fictional world that the original story doesn't confirm.",
    published: "2026-07-30",
    updated: "2026-12-28",
    diagram: {
      src: "/images/canon-headcanon-fanon-diagram.svg",
      alt: "Diagram comparing canon, headcanon, fanon, and canon divergence with brief examples.",
      caption: "Where headcanon sits alongside canon, fanon, and canon divergence.",
    },
    sections: [
      {
        title: "Headcanon in plain language",
        paragraphs: [
          "Canon is what the original work establishes. A headcanon sits outside that record. It can be compatible with canon, but it remains a fan interpretation unless the creator later confirms it.",
          "The scale can be tiny. A character always orders the same drink. Two teammates have a routine before difficult missions. Someone keeps a broken object because replacing it would feel like admitting a chapter of their life is over. None of these details needs to rewrite the plot.",
        ],
        reference: {
          label: "Dictionary.com: headcanon",
          href: "https://www.dictionary.com/culture/slang/headcanon",
          note: "This slang explainer describes headcanon as a fan's personal interpretation outside the official account. The examples and writing exercises here are our own.",
        },
      },
      {
        id: "headcanon-in-fanfiction",
        title: "What is a headcanon in fanfiction?",
        paragraphs: ["In fanfiction, a headcanon can give a character a motive, habit, or memory the original story leaves open."],
        exampleNote: "The book shows Mira leaving early. You imagine she hates goodbyes. In your fic, she leaves Rowan a note instead of waking him.",
        links: [{ href: "/guides/how-to-write-a-character-headcanon", label: "See how to write a character headcanon" }],
      },
      {
        id: "section-2",
        title: "Why fans make headcanons",
        paragraphs: [
          "Fans use headcanons to explore moments a story leaves open. Sometimes that is deliberate, and sometimes a series simply has no reason to show what a character does on an ordinary afternoon.",
          "They also make useful writing prompts. A small private habit can create a scene faster than a broad trait such as brave, shy, or mysterious because it gives another character something specific to notice.",
        ],
        items: [
          "To connect two canon moments that feel emotionally unfinished",
          "To test a relationship outside the main plot",
          "To give an original scene a concrete starting point",
          "To talk with other fans about different readings of a character",
        ],
      },
      {
        id: "section-3",
        title: "How to share one clearly",
        paragraphs: [
          "Present a headcanon as your interpretation, not as a fact everyone missed. Phrases such as “I like to imagine” or “my headcanon is” make the boundary clear without weakening the idea.",
          "If the idea touches a sensitive topic or contradicts a major canon event, add enough context for readers to understand the version you are discussing. A short note is usually better than a long defense.",
        ],
      },
      {
        id: "section-4",
        title: "Four common types of headcanons with original examples",
        paragraphs: [
          "Writers usually return to four practical categories when building character notes. Seeing them side by side helps you pick a scale that fits your story instead of trying to invent an entire biography at once.",
          "Notice that every strong example below hinges on an observable action or choice. That makes it immediately usable in fanfiction, roleplay, or character sheets.",
        ],
        table: {
          caption: "Four practical headcanon categories with original invented examples",
          columns: ["Category", "What it adds", "Invented example"],
          rows: [
            [
              "Everyday habit",
              "A small physical routine or personal preference",
              "Mira checks the platform clock twice before boarding and always keeps a spare ticket stub as a bookmark.",
            ],
            [
              "Backstory gap",
              "A plausible reason behind an established trait",
              "Rowan learned to cook simple soups quickly because his older sister worked night shifts at the harbor.",
            ],
            [
              "Relationship dynamic",
              "An unspoken routine shared between two characters",
              "Whenever Rowan forgets his gloves in winter, Mira drops an extra pair beside his bag without mentioning it.",
            ],
            [
              "Post-canon glimpse",
              "A quiet life detail after the main plot concludes",
              "Years after leaving the city, Mira still wakes at dawn out of habit and opens the shutters before anyone else.",
            ],
          ],
        },
      },
      {
        id: "section-5",
        title: "From a one-line idea to a usable scene",
        paragraphs: [
          "A single sentence becomes a scene the moment another character interrupts the routine. If Mira leaves early to avoid goodbyes, let Rowan arrive at the platform five minutes ahead of schedule carrying two paper cups of tea.",
          "Keeping the focus on one small interruption prevents over-explaining. You do not need a long monologue about why Mira dislikes farewells when a short exchange on a chilly platform shows it cleanly.",
        ],
        steps: [
          "Pick one concrete habit or unspoken preference.",
          "Choose a second character who notices it by accident.",
          "Let the first character deflect, explain, or change the subject in voice.",
          "Close the moment with a small shift in what the two characters understand about each other.",
        ],
      },
    ],
    faqs: [
      { q: "What does headcanon mean in anime?", a: "It means the same thing as in other fiction: a fan's own interpretation that the source does not establish. Imagining a character's private routine can be a headcanon; an event shown in an episode is part of the source record." },
      { q: "Is it headcanon, head canon, or headcannon?", a: "Headcanon is the usual spelling of this fandom term. Head canon is also used as a search phrase; headcannon adds an extra n. These spellings do not describe different kinds of character-writing tools." },
      { q: "What kinds of headcanons can I write?", a: "You can explore daily habits, relationships, motivations, or life between established events. Choose one detail and make clear which part is your interpretation. A complete invented biography or a changed major event may be better described as an AU." },
      {
        q: "Can a headcanon contradict canon?",
        a: "Yes. Changing an event the original story establishes is usually called canon divergence.",
        link: { href: "/guides/headcanon-vs-canon#can-headcanons-go-against-canon", label: "See how canon divergence works" },
      },
      {
        q: "Does a popular headcanon become canon?",
        a: "No. Popularity can make an idea common in a fandom, but only the source or its authorized creators can establish official canon.",
      },
      {
        q: "Can original characters (OCs) have headcanons too?",
        a: "Yes. Writers and roleplayers often call loose, untested ideas about their own OCs headcanons before locking them into a final story draft or character sheet.",
      },
    ],
    relatedLinks: [
      { href: "/headcanon-template", label: "Separate facts and interpretation in a worksheet" },
      { href: "/writing-prompt-generator", label: "Free headcanon writing prompts" },
      { href: "/guides/headcanon-vs-canon", label: "Headcanon vs. canon" },
      { href: "/guides/how-to-write-a-character-headcanon", label: "How to write a character headcanon" },
      { href: "/#generator", label: "Try the headcanon generator" },
    ],
  },
  {
    slug: "headcanon-vs-canon",
    title: "Headcanon vs. Canon: What's the Difference?",
    description:
      "Compare headcanon and canon, see where fanon and canon divergence fit, and label character ideas clearly when writing fanfiction or discussing a fandom.",
    intro:
      "Canon is what the original story establishes. A headcanon is an idea a fan adds.",
    published: "2026-07-30",
    updated: "2026-12-28",
    diagram: {
      src: "/images/canon-headcanon-fanon-diagram.svg",
      alt: "Visual comparison of canon, headcanon, fanon, and canon divergence.",
      caption: "Use these four categories to distinguish official source facts from creative fan interpretation.",
    },
    sections: [
      {
        title: "One character, three ways to read the story",
        paragraphs: [
          "The same scene can have an official detail, a personal interpretation, and a reading that catches on among fans. Here's how they differ for Mira, an invented character.",
        ],
        comparison: [
          { term: "Canon", meaning: "A detail the original story establishes.", example: "Mira catches the early train in the book." },
          { term: "Headcanon", meaning: "One fan's interpretation.", example: "You imagine she leaves early to avoid goodbyes." },
          { term: "Fanon", meaning: "An unofficial idea many fans share.", example: "Many fans imagine she goes to watch the sunrise." },
        ],
        reference: {
          label: "Merriam-Webster: Words We're Watching: Headcanon",
          href: "https://www.merriam-webster.com/wordplay/words-were-watching-headcanon-fanon",
          note: "Merriam-Webster explains how fandoms use canon, headcanon, and fanon. The train scene above is our own example.",
        },
      },
      {
        title: "Why the labels matter",
        paragraphs: [
          "Clear labels keep discussions from turning into arguments about evidence when people are really sharing preferences. They also help readers decide what kind of story or post they are opening.",
          "You do not need to attach a disclaimer to every sentence. State the frame once, especially when the idea is popular enough to be confused with the source or when different adaptations handle the detail differently.",
        ],
      },
      {
        title: "When sources disagree",
        paragraphs: [
          "Name the version you mean when sources disagree. Long-running series may have novels, games, films, translations, and adaptations that do not line up perfectly. An idea can be canon in one adaptation and unsupported in another.",
          "When you are unsure, describe what you observed instead of making a broad claim. That leaves room for another source without forcing the discussion into a winner and loser.",
        ],
      },
      {
        title: "Five common edge cases writers run into",
        paragraphs: [
          "Real fandom discussions rarely stay neat. Most confusion happens in the gray areas between strict text and later commentary.",
          "Knowing how to label these edge cases keeps your author notes clear and helps readers understand what kind of story they are stepping into.",
        ],
        items: [
          "Word of creator / interview comments: when an author answers a question outside the published text, note whether your draft follows the interview or sticks strictly to the book or episode.",
          "Adaptation-specific canon: when an anime episode or film adds a scene missing from the original manga or novel, name the adaptation so readers know which continuity applies.",
          "Popular fanon conventions: when a trait appears in hundreds of fanfics but never in the source, treat it as an optional shared trope rather than a fact readers must accept.",
          "Canon divergence: when a story keeps the official cast and setting up to a specific chapter and then changes one outcome, state the exact turning point in your summary or opening note.",
          "Canon-compliant headcanon: when an invented detail fills an off-screen weekend without altering any confirmed event, anchor it to one visible moment from the surrounding chapters.",
        ],
      },
      {
        title: "A quick checklist before tagging your fic or post",
        paragraphs: [
          "Before posting a character study, ship thread, or fanfiction chapter, run through four quick checks so your framing matches what readers will actually find inside.",
        ],
        items: [
          "Did I keep official events intact, or did I change a confirmed plot point (canon divergence)?",
          "Am I relying on a popular fanon personality joke that differs from the source work?",
          "If the franchise has multiple adaptations, did I note which version my scene follows?",
          "Did I separate verified facts from personal interpretation when discussing the character with other fans?",
        ],
      },
    ],
    faqs: [
      {
        id: "can-headcanons-go-against-canon",
        q: "Can headcanons go against canon?",
        a: "Yes. If the book shows Mira catching the early train and your fic has her miss it, you've changed an event the story establishes. In fanfiction, that's usually called canon divergence. Giving her a reason for catching the train adds a detail without changing the event.",
      },
      {
        q: "Is fanon the same as headcanon?",
        a: "Not exactly. A headcanon can belong to one person. Fanon is a shared fan idea that has become common, even though it is still unofficial.",
      },
      {
        q: "Can an author confirm a headcanon later?",
        a: "Yes. If an authorized source confirms the detail, it may become canon. The status depends on what the fandom treats as an official source.",
      },
      {
        q: "What is canon-compliant fanfiction?",
        a: "Canon-compliant fanfiction adds headcanons, private scenes, or off-screen conversations that fit cleanly between established source events without contradicting the official timeline.",
      },
      {
        q: "Where does an Alternate Universe (AU) fit?",
        a: "An AU deliberately replaces the original setting, time period, or core rules of the story. It goes further than a single canon-compliant headcanon while keeping the characters' core personalities recognizable.",
      },
    ],
    relatedLinks: [
      { href: "/guides/what-is-a-headcanon", label: "What is a headcanon?" },
      { href: "/guides/how-to-write-a-character-headcanon", label: "Write a character headcanon" },
      { href: "/guides/how-to-avoid-ooc-in-fanfiction", label: "Keep headcanons in-character" },
      { href: "/guides/au-worldbuilding-for-character-headcanons", label: "Alternate Universe (AU) guide" },
      { href: "/#generator", label: "Generate an idea" },
    ],
  },
  ...DEEP_WRITING_GUIDES,
  ...EDITORIAL_WRITING_GUIDES,
];

export function findWritingGuide(slug: string) {
  return WRITING_GUIDES.find((guide) => guide.slug === slug);
}

export function formatGuideDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
