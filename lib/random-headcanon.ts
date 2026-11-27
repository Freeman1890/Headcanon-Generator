export const RANDOM_HEADCANON_PATH = "/random-headcanon-generator";
export const CAST_SIZES = [1, 2, 3, 4] as const;
export type CastSize = typeof CAST_SIZES[number];

export const NAME_LIMIT = 80;
export const SAVED_LIMIT = 50;
export const SAVED_KEY = "headcanon-random-saved-v1";
const TEXT_LIMIT = 1200;
const placeholders = ["Character A", "Character B", "Character C", "Character D"];

const patterns: Record<CastSize, readonly string[]> = {
  1: [
    "{1} keeps theater tickets in a cookbook. The ones from terrible shows get their own page.",
    "{1} always takes the long way home when there is good news to tell.",
    "{1} fixes the loose leg on a chair, then leaves it in exactly the same crooked spot.",
    "{1} lends out books with the best page marked. No one has guessed the reason for the mark yet.",
    "{1} brings two mugs to an empty room out of habit and drinks from the smaller one.",
    "{1} knows how long the kettle takes and uses those minutes to rehearse difficult apologies.",
    "{1} writes a list before going to the market but buys one thing that was never on it.",
    "{1} saves the last stamp on every sheet for a letter that has not been written yet.",
  ],
  2: [
    "{1} always chooses the window seat. {2} pretends not to notice and books it first.",
    "{1} makes a terrible paper boat. {2} repairs it with the corner of a very important letter.",
    "{1} remembers the route but not the address. {2} recognizes the right door from the color of its bell.",
    "{1} tests a new recipe on a smaller plate first. {2} asks to eat the test portion every time.",
    "{1} returns the spare gloves with a note tucked inside. {2} puts the note in a pocket without reading it until the walk home.",
    "{1} rings the bell twice to say the coast is clear. {2} answers with the knock they both agreed to retire years ago.",
    "{1} never finishes a crossword at breakfast. {2} leaves one clue blank so they have something to argue about after dinner.",
    "{1} keeps the burned photo. {2} draws in the missing corner from memory.",
  ],
  3: [
    "{1} hides the plan. {2} covers for the delay. {3} walks in holding the only clue that gives them away.",
    "{1} builds a shelf that leans. {2} wedges a coin under one corner. {3} asks how a coin from a different country got there.",
    "{1} packs the snacks, {2} brings a map with no street names, and {3} recognizes the route from an old bus ticket.",
    "{1} finishes the puzzle without looking at the box. {2} admits to hiding the last piece. {3} turns it over to reveal a date.",
    "{1} offers to clear the table. {2} catches a glass before it falls. {3} picks up the handwritten place card stuck underneath.",
    "{1} claims the key belongs to nobody. {2} slips it back onto the hook. {3} knows which door was left unlocked that morning.",
    "{1} suggests a picnic indoors. {2} unfolds the only clean sheet. {3} refuses to sit anywhere but the imaginary shade.",
    "{1} draws a circle around a closed station on the map. {2} remembers the last train that stopped there. {3} has the timetable in a back pocket.",
  ],
  4: [
    "{1} picks up a parcel with no return address. {2} recognizes the string. {3} remembers who bought it, and {4} asks why the parcel is ticking like a kitchen timer.",
    "{1} suggests a quiet evening. {2} gets out the cards. {3} introduces a rule nobody recalls, and {4} deals an extra hand to keep the argument going.",
    "{1} finds a recipe written on the back of a map. {2} reads the handwriting. {3} starts measuring flour while {4} checks where the map leads.",
    "{1} puts the kettle on. {2} sets the table for one too many. {3} sets out the good cup, and {4} goes to unlock the gate without asking why.",
    "{1} saves a seat with a coat. {2} leaves a note in the pocket. {3} takes the coat by mistake, and {4} gets to the seat first.",
    "{1} records the directions. {2} notices a missing turn. {3} tries it anyway, and {4} waits by the fork with a spare flashlight.",
    "{1} suggests mending an old banner. {2} supplies the thread. {3} recognizes a name stitched into the hem, and {4} unfolds the rest instead of cutting it off.",
    "{1} wants to end rehearsal early. {2} asks for one more run. {3} plays the wrong cue, and {4} quietly rewrites the scene to use it.",
  ],
};

export type RandomHeadcanon = { names: string[]; text: string };
export type HeadcanonDraw = RandomHeadcanon & { patternIndex: number };

export function drawHeadcanon(
  size: CastSize,
  values: readonly string[],
  previousIndex?: number,
  random = Math.random,
): HeadcanonDraw {
  const names = placeholders.slice(0, size).map((placeholder, i) => values[i]?.trim().replace(/\s+/g, " ").slice(0, NAME_LIMIT) || placeholder);
  const pool = patterns[size];
  const skip = previousIndex !== undefined && Number.isInteger(previousIndex) && previousIndex >= 0 && previousIndex < pool.length ? previousIndex : undefined;
  const roll = Math.floor(random() * (pool.length - Number(skip !== undefined)));
  const patternIndex = skip !== undefined && roll >= skip ? roll + 1 : roll;
  return { names, text: pool[patternIndex].replace(/\{([1-4])\}/g, (_, slot: string) => names[Number(slot) - 1]), patternIndex };
}

export function headcanonKey({ names, text }: RandomHeadcanon) {
  return JSON.stringify([names, text]);
}

export function readSavedHeadcanons(raw: string | null): RandomHeadcanon[] {
  if (!raw) return [];
  let saved: unknown;
  try { saved = JSON.parse(raw); } catch { return []; }
  if (!Array.isArray(saved)) return [];
  const seen = new Set<string>();
  const entries: RandomHeadcanon[] = [];
  for (const value of saved) {
    if (!value || !Array.isArray(value.names) || value.names.length < 1 || value.names.length > 4
      || !value.names.every((name: unknown) => typeof name === "string" && name.trim() && name.length <= NAME_LIMIT)
      || typeof value.text !== "string" || !value.text.trim() || value.text.length > TEXT_LIMIT) continue;
    const entry: RandomHeadcanon = { names: value.names, text: value.text };
    const key = headcanonKey(entry);
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push(entry);
    if (entries.length === SAVED_LIMIT) break;
  }
  return entries;
}

export function savedHeadcanonText(entries: readonly RandomHeadcanon[]) {
  return entries.map(({ names, text }) => `${names.join(", ")}\n${text}`).join("\n\n");
}
