import { EXTENDED_CHARACTER_EXAMPLES } from "./fandom-characters";
import { STATIC_HEADCANON_EXAMPLES } from "./static-examples";

// Keep the two homepage selections separate from the canonical character index.
function pickCharacter(slug: string) {
  const entry = EXTENDED_CHARACTER_EXAMPLES.find((item) => item.characterSlug === slug);
  if (!entry) throw new Error(`Unknown homepage character: ${slug}`);
  return entry;
}

export const SHOWCASE_EXAMPLES = [...STATIC_HEADCANON_EXAMPLES, pickCharacter("jinx")];

export const FEATURED_EXAMPLES = [
  "astarion",
  "percy-jackson",
  "sans",
  "sirius-black",
  "levi-ackerman",
  "shadow-the-hedgehog",
].map(pickCharacter);
