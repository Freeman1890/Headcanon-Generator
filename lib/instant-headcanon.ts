import { measure } from './measurement';
import type { GenerationMode } from '@/lib/commerce';
import type { GenerationTone, RelationshipKind } from '@/commerce/src/config/generation-options';

import { identify, pairs } from './reading';
import { STATIC_HEADCANON_EXAMPLES } from './static-examples';
import { EXTENDED_CHARACTER_EXAMPLES } from './fandom-characters';
import { settings, shelves } from './reading-shelf';
const archive = new Map(
  [...STATIC_HEADCANON_EXAMPLES, ...EXTENDED_CHARACTER_EXAMPLES].map(
    (entry) => [entry.shareUrl.split('/').pop(), [entry.content, ...entry.moreIdeas]] as const,
  ),
);

export function characterPool(id: string) {
  return Array.from(new Set([...shelves[id].lines, ...(archive.get(id) ?? [])]));
}
export interface InstantPreviewInput {
  similar?: boolean;
  context?: string;
  canon?: 'open' | 'canon' | 'au';
  characterName: string;
  secondCharacter?: string;
  workName?: string;
  mode: GenerationMode;
  relationshipKind?: RelationshipKind;
  tone?: GenerationTone;
  scenario?: string;
}

export interface InstantPreviewResult {
  id: string;
  characterName: string;
  workName?: string;
  unlocked: string[];
  lockedHints: string[];
  source?: string;
  input?: InstantPreviewInput;
}

const CHARACTER_POOL = [
  '{1} keeps a small repair kit in the back of a drawer and fixes chipped mugs or loose hinges before anyone admits they broke them.',
  '{1} always orders one extra side dish when eating with people they trust, claiming they misread the menu so nobody feels awkward taking it.',
  '{1} remembers exact weather details from important days, down to whether the pavement was still wet when they walked home.',
  '{1} rehearses casual greetings in their head whenever they arrive early, then abandons the whole plan the second the door opens.',
  '{1} keeps one worn-out jacket long past the point of looking neat because the inner pocket still holds an old note they refuse to throw away.',
  '{1} quietly rearranges borrowed items before returning them, leaving everything slightly cleaner than the day they asked for it.',
  '{1} listens to the same three songs while working through a hard problem and immediately turns the volume down if someone knocks.',
  '{1} writes reminder lists on the backs of receipts, loses the receipts, and somehow still remembers the one item that mattered to someone else.',
  '{1} tests whether a new seat wobbles before sitting down, then deliberately takes the wobbly one so nobody else has to deal with it.',
  '{1} insists they do not have a sweet tooth, yet always knows which bakery closes earliest on rainy afternoons.',
  '{1} leaves a lamp on in the hallway whenever they are the last person awake, pretending it is only to stop themselves from tripping.',
  '{1} saves half-used notebooks from past projects because throwing away unfinished pages feels like admitting the effort never counted.',
];

const FLUFF_CHARACTER_POOL = [
  '{1} keeps a spare umbrella by the door that is actually too large for one person, just in case someone gets caught in sudden rain.',
  '{1} learns how their favorite people take tea or coffee without ever asking twice, and plays it off as an accidental guess.',
  '{1} leaves tiny folded paper stars or doodles on the corners of shared notes when they think the other person has had a long week.',
  '{1} always walks on the curb side of a busy street without pointing it out, switching sides smoothly whenever the sidewalk turns.',
  '{1} warms up cold mugs with hot water before pouring a drink for a tired friend, insisting it is just basic kitchen efficiency.',
  '{1} keeps an old photo tucked inside a book they reread every winter so it feels like a quiet surprise whenever they reach that chapter.',
];

const OC_POOL = [
  '{1} refuses to admit they are superstitious, yet follows one tiny ritual before every risky decision and gets irritable if interrupted halfway through.',
  '{1} learned a practical skill out of sheer necessity years ago and is still baffled whenever someone calls it impressive.',
  '{1} keeps two completely different versions of their backstory ready: a short boring one for strangers, and a messier honest one they almost never finish.',
  '{1} measures how much they trust a place by whether they can fall asleep without checking the latch twice.',
  '{1} carries one seemingly useless souvenir everywhere they go and gives a different joke explanation every time someone asks about it.',
  '{1} talks faster when trying to hide that they care, accidentally giving away the exact detail they meant to skip.',
  '{1} has a terrible poker face for mild inconveniences but stays eerily calm when an actual crisis hits.',
  '{1} remembers the names of every stray animal near their home base, even when they struggle to recall important titles.',
];

const RELATIONSHIP_ROMANCE_POOL = [
  '{1} always notices when {2} is trying to stay awake past exhaustion and quietly moves a blanket within reach without starting an argument about bedtime.',
  '{1} keeps a mental list of small things {2} mentions liking in passing, then acts completely casual when one turns up weeks later.',
  "{1} steals sips from {2}'s mug just to complain about how it tastes, even though {2} has started making it slightly closer to {1}'s preference on purpose.",
  "{1} reaches for {2}'s sleeve in crowded places before either of them thinks about it, and {2} slows their pace without looking back.",
  '{1} leaves brief, practical notes on the kitchen counter that always end with one unexpectedly soft postscript {2} saves in a desk drawer.',
  '{1} pretends not to care about anniversaries or dates, yet somehow clears their entire evening whenever {2} has had a brutal week.',
  "{1} borrows {2}'s scarf or jacket on cold mornings and returns it smelling faintly of cedar and coffee, which {2} secretly refuses to wash right away.",
  "{1} and {2} have an unspoken system of shared glances across loud rooms that means 'five more minutes and we are leaving together.'",
];

const RELATIONSHIP_FRIENDSHIP_POOL = [
  '{1} and {2} can spend an entire afternoon in the same room doing completely separate projects and still call it the best hangout of the month.',
  '{1} knows exactly which minor annoyance will make {2} start a ten-minute rant, and occasionally brings it up just to distract {2} from real stress.',
  '{1} always grabs the extra napkins, chargers, or bandages because {2} swears they packed everything and never actually does.',
  "{1} shows up at {2}'s door with two bowls of takeout and zero dramatic speeches whenever something goes sideways.",
  '{1} keeps track of every terrible joke {2} has ever told and quotes them back with total deadpan accuracy months later.',
  '{1} and {2} argue fiercely over pointless trivia for twenty minutes, then immediately unite the second a third person disagrees with either of them.',
  "{1} borrows {2}'s pen, jacket, or notebook and returns it weeks later with an unrelated snack tucked beside it as silent interest.",
  '{1} notices when {2} goes unusually quiet in a group conversation and smoothly steers the topic away without drawing attention to it.',
];

const RELATIONSHIP_RIVALS_POOL = [
  '{1} refuses to let anyone else beat {2} at their specialty, claiming that if {2} loses to a stranger it ruins the whole point of keeping score.',
  "{1} leaves sharp, nitpicky margin notes on {2}'s plans that accidentally fix the one flaw nobody else spotted.",
  '{1} and {2} turn even ordinary errands into a timed competition, yet both slow down the instant the other actually hits trouble.',
  "{1} memorizes {2}'s tell before a risky move and calls it out aloud, forcing {2} to invent a better strategy on the spot.",
  '{1} buys the last decent coffee just to watch {2} glare, then slides half the pastries across the table without saying a word.',
  '{1} insists they only stepped in to protect their own reputation, and {2} lets the excuse stand while quietly keeping track of the debt.',
  '{1} and {2} claim they cannot stand working together, yet finish shared tasks in half the time anyone else manages.',
  "{1} complains endlessly about {2}'s methods, then instinctively defends those exact methods whenever an outsider criticizes them.",
];

const RELATIONSHIP_ANY_POOL = [
  ...RELATIONSHIP_ROMANCE_POOL.slice(0, 4),
  ...RELATIONSHIP_FRIENDSHIP_POOL.slice(0, 4),
  ...RELATIONSHIP_RIVALS_POOL.slice(0, 4),
];

const CUSTOM_WORLD_CHARACTER_POOL = [
  'Within the rules of {w}, {1} keeps a private routine that looks ordinary to outsiders but quietly protects the people around them.',
  '{1} has memorized every unspoken shortcut and unwritten rule in {w}, yet pretends to be surprised whenever a newcomer points one out.',
  'Whenever tensions rise in {w}, {1} buys five extra minutes of calm by fixing a small practical problem nobody else noticed.',
  '{1} keeps one small souvenir from their earliest days in {w} tucked out of sight, checking on it only when a hard choice is coming.',
  'People in {w} assume {1} never loses focus, unaware that {1} rehearses ordinary conversations twice before walking into a quiet room.',
  '{1} leaves practical supplies in places others forget to check across {w}, insisting it is pure habit rather than worry.',
];

const CUSTOM_WORLD_RELATIONSHIP_POOL = [
  'In {w}, {1} and {2} rely on a shared signal that takes half a second to exchange and has already saved them from three awkward situations.',
  '{1} keeps track of the small routines {2} drops whenever pressure builds in {w}, stepping in quietly before anyone else notices.',
  'After a long day in {w}, {1} and {2} unwind by trading dry commentary about the people they had to stay polite to.',
  '{1} claims {2} makes terrible plans for surviving {w}, yet always shows up early with the exact spare item {2} forgot to pack.',
  'Whenever {w} gets loud or unpredictable, {1} automatically matches pace with {2} so neither of them gets separated in the crowd.',
  '{1} leaves brief practical notes for {2} around their usual corner of {w}, always slipping in one unexpectedly personal remark at the end.',
];

const CUSTOM_WORLD_OC_POOL = [
  'Growing up in {w} taught {1} one practical survival habit that still surprises friends even when the danger is long over.',
  '{1} tells strangers a short, tidy version of how they ended up in {w}, reserving the messier honest story for people who earn their trust.',
  'In {w}, {1} judges whether a room is safe by noticing the exits first and whether anyone leaves a light burning after midnight.',
  '{1} keeps an old notebook filled with rough sketches, favors owed, and quiet places to rest across {w}.',
  'Everyone in {w} sees {1} as composed under crisis, so nobody expects how flustered {1} gets over a simple sincere compliment.',
  '{1} learned a niche craft out of necessity in {w} and still downplays it whenever someone asks how they got so good at it.',
];

const TONE_CHARACTER_POOLS: Partial<Record<GenerationTone, readonly string[]>> = {
  funny: [
    '{1} insists they have a strict budget and zero impulse control issues, yet owns four nearly identical mugs bought for "emergency guests."',
    '{1} tries to look mysterious during quiet pauses, only to ruin the mood immediately by forgetting what they walked into the room to grab.',
    '{1} maintains a completely serious rivalry with a local stray cat or vending machine and refuses to admit they are currently losing.',
    '{1} gives confident directions to places they have visited once, then smoothly pretends the scenic detour was the plan all along.',
  ],
  chaotic: [
    '{1} solves a minor inconvenience in the most unnecessarily dramatic way available, leaving three witnesses trying to reconstruct what just happened.',
    '{1} starts an innocent five-minute errand and somehow returns with a stray souvenir, two conflicting stories, and zero of the original item.',
    '{1} treats every gentle warning as a personal challenge, then acts deeply offended when everyone else already prepared a backup plan.',
    '{1} sends a single vague message at midnight and turns off notifications, sparking an entire group-chat investigation before breakfast.',
  ],
  angst: [
    '{1} still sets out an extra cup or saves an empty chair out of muscle memory before catching themselves and putting it quietly away.',
    '{1} measures every calm afternoon against the day everything changed, waiting for the moment they will have to pack light again.',
    '{1} apologizes for small inconveniences with practiced speed because they learned early that staying useful was safer than asking for help.',
    '{1} keeps old promises long after the person who asked for them stopped keeping track, unsure who they would be if they finally let go.',
  ],
  comfort: [
    '{1} notices when someone is running on empty and offers a simple low-pressure task instead of forcing a heavy conversation.',
    '{1} keeps a spare blanket, tea bag, or quiet playlist ready for bad evenings and never makes anyone explain why they needed it.',
    '{1} sits beside a stressed friend in companionable silence until their breathing slows, treating ordinary presence as the whole point.',
    '{1} remembers the small reassurance someone gave them years ago and passes the exact same calm phrasing along when a friend spirals.',
  ],
};

function fillTemplate(template: string, first: string, second: string, scenario?: string, work?: string) {
  const values: Record<string, string> = { "1": first, "2": second, w: work || 'their world' };
  let result = template.replace(/\{([12w])\}/g, (_, key: string) => values[key]);
  if (scenario) {
    const cleanScene = scenario.trim().replace(/[.!?]+$/, '');
    if (cleanScene) {
      result = `Scene hook (${cleanScene}): ${result}`;
    }
  }
  return result;
}

function pickDistinct(pool: readonly string[], count: number, previous: readonly string[] = []): string[] {
  const fresh = pool.filter((item) => !previous.includes(item));
  const source = [...(fresh.length >= count ? fresh : pool)];
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  return source.slice(0, count);
}

export function generateInstantPreview(
  input: InstantPreviewInput,
  previousTemplates: readonly string[] = [],
  deterministic = false,
): { preview: InstantPreviewResult; templates: string[] } {
  const first = input.characterName.trim() || 'Character A';
  const second = input.secondCharacter?.trim() || 'Character B';
  const work = input.workName?.trim() || undefined;
  const scene = input.scenario?.trim() || undefined;

  const { id, world } = identify(first, second, work || '', input.mode, input.relationshipKind);
  const shortName = id ? shelves[id].name : '';
  const worldName = world ? settings[world].name : work;
  const pair = input.mode === 'relationship';
  const both = pair ? first + ' & ' + second : first;
  const tone = input.tone || 'any';

  let pool: readonly string[];
  const hasCustomWork = Boolean(work && !id && !world);
  if (input.mode === 'relationship') {
    if (hasCustomWork) {
      const baseRel =
        input.relationshipKind === 'romance'
          ? RELATIONSHIP_ROMANCE_POOL
          : input.relationshipKind === 'friendship'
            ? RELATIONSHIP_FRIENDSHIP_POOL
            : input.relationshipKind === 'rivals'
              ? RELATIONSHIP_RIVALS_POOL
              : RELATIONSHIP_ANY_POOL;
      pool = [...CUSTOM_WORLD_RELATIONSHIP_POOL, ...baseRel.slice(0, 4)];
    } else if (input.relationshipKind === 'romance') pool = RELATIONSHIP_ROMANCE_POOL;
    else if (input.relationshipKind === 'friendship') pool = RELATIONSHIP_FRIENDSHIP_POOL;
    else if (input.relationshipKind === 'rivals') pool = RELATIONSHIP_RIVALS_POOL;
    else pool = RELATIONSHIP_ANY_POOL;
  } else if (input.mode === 'oc') {
    const toneExtras = TONE_CHARACTER_POOLS[tone] ?? [];
    if (hasCustomWork) {
      pool = [...CUSTOM_WORLD_OC_POOL, ...toneExtras];
    } else {
      pool = input.tone === 'fluff' ? [...FLUFF_CHARACTER_POOL, ...OC_POOL] : [...toneExtras, ...OC_POOL];
    }
  } else {
    const toneExtras = TONE_CHARACTER_POOLS[tone] ?? [];
    if (hasCustomWork) {
      pool = [...CUSTOM_WORLD_CHARACTER_POOL, ...toneExtras];
    } else if (input.tone === 'fluff') {
      pool = FLUFF_CHARACTER_POOL;
    } else if (toneExtras.length > 0) {
      pool = [...toneExtras, ...CHARACTER_POOL.slice(0, 6)];
    } else {
      pool = CHARACTER_POOL;
    }
  }
  const focus: Record<GenerationTone, number[]> = {
    any: [],
    funny: [0, 1],
    chaotic: [1, 0],
    fluff: [2, 3],
    romantic: [2, 3],
    comfort: [3, 2],
    slow: [2, 6],
    angst: [4, 5],
    daily: [6, 7],
  };
  const beats: Partial<Record<GenerationTone, string[]>> = {
    funny: [
      'The evidence is a very unfortunate group photo.',
      'Nobody is allowed to mention the incident at dinner.',
    ],
    chaotic: ['A group chat and three conflicting alibis follow.', 'By noon the whole street has a theory.'],
    angst: [
      'It gets harder each year to remember who started the ritual.',
      'Only one person would have noticed the change, and they’re gone.',
    ],
    comfort: [
      'Somebody quietly stays nearby until the shaking stops.',
      'It helps on the days when talking feels impossible.',
    ],
    romantic: [
      'A tiny heart drawn in the margin gives the game away.',
      'It takes weeks to work up the courage to call it a date.',
    ],
    slow: [
      'Months later, the same gesture means a little more.',
      'It takes a whole season before the favor is returned.',
    ],
    daily: ['It fits neatly between breakfast and the first errand.', 'By Thursday it has become routine.'],
    fluff: [
      'It always ends with something sweet to share.',
      'There is a mug of hot chocolate waiting afterward.',
    ],
  };
  const safeTone =
    tone === 'romantic' && pair && ['friendship', 'rivals'].includes(input.relationshipKind || '')
      ? 'any'
      : tone;
  const preferred = focus[safeTone] || [];
  const roleLines = id ? characterPool(id) : [];
  const useWorld = !!world && !id;
  const knownPair = id ? pairs[id] : undefined;
  const names =
    knownPair && !pair
      ? {
          ...input,
          mode: 'relationship' as const,
          characterName: knownPair[0],
          secondCharacter: knownPair[1],
          relationshipKind: 'romance' as const,
        }
      : input;

  if (id) pool = roleLines;
  else if (useWorld) {
    const lines = settings[world!].lines;
    pool = pair
      ? lines.map(
          (line, i) =>
            '{1} ' +
            line +
            '. ' +
            (input.relationshipKind === 'rivals'
              ? ['{2} takes that as a challenge.', '{2} starts keeping score.'][i % 2]
              : input.relationshipKind === 'romance'
                ? [
                    '{2} decides this is the perfect excuse for a date.',
                    '{2} writes the detail down for their anniversary.',
                  ][i % 2]
                : [
                    '{2} is the only person trusted with the full story.',
                    '{2} volunteers to help next time.',
                  ][i % 2]),
        )
      : lines;
  }
  if (hasCustomWork) {
    pool = pool.map((tpl) => tpl.includes('{w}') ? tpl : 'In {w}, ' + tpl);
  }
  // A continued idea is a reference, never a result or a repeated scene prefix.
  const reference = input.similar ? [scene, input.context].filter(Boolean).join(' ') : '';
  const eligible = pool.filter((tpl) => {
    if (!reference) return true;
    const sample = id ? tpl : useWorld && !pair ? first + ' ' + tpl : fillTemplate(tpl, first, second, undefined, worldName);
    return !reference.includes(sample);
  });
  const available = eligible.length >= 2 ? eligible : pool;
  const primary = id
    ? preferred.map((i) => pool[i]).filter((t) => available.includes(t) && !previousTemplates.includes(t))
    : [];
  const remaining = available.filter((t) => !primary.includes(t));
  const extras = id && preferred.length ? remaining.filter((t) => !shelves[id].lines.includes(t)) : remaining;
  const secondary = extras.length >= 2 ? extras : remaining;
  const chosen = [
    ...primary,
    ...(deterministic ? secondary.slice(0, 2) : pickDistinct(secondary, 2, previousTemplates)),
  ].slice(0, 2);
  const prompt = input.similar ? undefined : scene;
  const unlocked = chosen.map((tpl, i) => {
    const style = beats[safeTone]?.[i];
    const suffix =
      style &&
      (!id ||
        !preferred.includes(pool.indexOf(tpl)) ||
        ['chaotic', 'slow', 'romantic', 'comfort'].includes(safeTone))
        ? ' ' + style
        : '';
    const hook = prompt ? 'Scene hook (' + prompt.replace(/[.!?]+$/, '') + '): ' : '';
    const auPrefix = !prompt && input.canon === 'au' ? 'AU angle: ' : '';
    if (id) return hook + auPrefix + (pair ? both + ' · ' + worldName + ' — ' : '') + tpl + suffix;
    if (useWorld) return hook + auPrefix + (pair ? fillTemplate(tpl, first, second, undefined, worldName) : first + ' ' + tpl + '.') + suffix;
    return auPrefix + fillTemplate(tpl, first, second, prompt, worldName) + suffix;
  });
  const displayName =
    knownPair && !pair ? shortName : input.mode === 'relationship' ? `${first} & ${second}` : first;
  const contextLabel = work ? `${displayName} in ${work}` : displayName;

  const lockedHints = [
    `Custom canon-aware habit tailored specifically to ${contextLabel}`,
    `Unexpected dialogue beat & private contradiction built for ${contextLabel}`,
    `Scene-ready turning point crafted around your exact prompt and tone`,
  ];

  return {
    preview: {
      id: deterministic ? 'instant-initial' : `instant-${Date.now()}`,
      characterName: displayName,
      workName: worldName,
      input: { ...names, workName: worldName },
      source: id
        ? shortName + ' collection'
        : useWorld
          ? worldName + ' collection'
          : hasCustomWork
            ? worldName + ' custom templates'
            : 'General templates',
      unlocked,
      lockedHints,
    },
    templates: chosen,
  };
}

function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).flatMap((word) => {
    if (ctx.measureText(word).width <= maxWidth) return [word];
    const chunks: string[] = [];
    let line = '';
    for (const char of word) {
      if (ctx.measureText(line + char).width > maxWidth) {
        chunks.push(line);
        line = '';
      }
      line += char;
    }
    return [...chunks, line];
  });
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadHeadcanonCardPng({
  characterName,
  workName,
  content,
  badge = 'HEADCANON',
  theme = 'midnight',
  renderTo,
}: {
  characterName: string;
  workName?: string;
  content: string;
  badge?: string;
  theme?: 'midnight' | 'berry' | 'forest';
  renderTo?: HTMLCanvasElement;
}) {
  if (typeof document === 'undefined') return;
  const width = 1080;
  const height = 1350;
  const canvas = renderTo ?? document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Soft aesthetic gradient background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.55, '#1e1b4b');
  bg.addColorStop(1, '#312e81');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  if (theme !== 'midnight') {
    ctx.fillStyle = theme === 'forest' ? '#103c36' : '#532442';
    ctx.fillRect(0, 0, width, height);
  }
  // Subtle decorative glow
  const glow = ctx.createRadialGradient(width * 0.82, height * 0.16, 40, width * 0.82, height * 0.16, 420);
  glow.addColorStop(0, 'rgba(129, 140, 248, 0.28)');
  glow.addColorStop(1, 'rgba(129, 140, 248, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Inner card panel
  const pad = 76;
  const cardX = pad;
  const cardY = 120;
  const cardW = width - pad * 2;
  const cardH = height - 240;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.strokeStyle = 'rgba(199, 210, 254, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 36);
  ctx.fill();
  ctx.stroke();

  // Badge pill
  ctx.fillStyle = 'rgba(129, 140, 248, 0.25)';
  ctx.beginPath();
  ctx.roundRect(cardX + 64, cardY + 68, 220, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#c7d2fe';
  ctx.font = "600 22px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(badge.toUpperCase(), cardX + 94, cardY + 99, 165);

  // Character title
  ctx.fillStyle = '#ffffff';
  ctx.font = "700 54px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const titleLines = wrapCanvasText(ctx, characterName || 'Character Headcanon', cardW - 128).slice(0, 2);
  let cursorY = cardY + 188;
  for (const line of titleLines) {
    ctx.fillText(line, cardX + 64, cursorY);
    cursorY += 66;
  }

  // Fandom subtitle
  if (workName) {
    ctx.fillStyle = '#a5b4fc';
    ctx.font = "500 30px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText(`in ${workName}`, cardX + 64, cursorY + 4, cardW - 128);
    cursorY += 54;
  }

  // Divider line
  cursorY += 20;
  ctx.strokeStyle = 'rgba(199, 210, 254, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + 64, cursorY);
  ctx.lineTo(cardX + cardW - 64, cursorY);
  ctx.stroke();
  cursorY += 72;

  // Body text
  ctx.fillStyle = '#f1f5f9';
  ctx.font = "400 38px Georgia, 'Times New Roman', serif";
  let size = content.length < 180 ? 54 : 42;
  ctx.font = '400 ' + size + 'px Georgia, serif';
  let bodyLines = wrapCanvasText(ctx, content.trim(), cardW - 128);
  const room = cardY + cardH - cursorY - 100;
  while (size > 14 && bodyLines.length * size * 1.36 > room) {
    size -= 1;
    ctx.font = '400 ' + size + 'px Georgia, serif';
    bodyLines = wrapCanvasText(ctx, content.trim(), cardW - 128);
  }
  const step = Math.min(size * 1.36, room / Math.max(bodyLines.length, 1));
  cursorY += Math.max(0, room - bodyLines.length * step) * 0.33;
  for (const line of bodyLines) {
    ctx.fillText(line, cardX + 64, cursorY, cardW - 128);
    cursorY += step;
  }

  // Footer watermark
  ctx.fillStyle = 'rgba(199, 210, 254, 0.72)';
  ctx.font = "600 26px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText('Fan interpretation    /    headcanongenerator.run', cardX + 64, cardY + cardH - 58);

  if (renderTo) return;
  const safeSlug =
    (characterName || 'headcanon')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'headcanon';

  const link = document.createElement('a');
  link.download = `${safeSlug}-headcanon-card.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  measure('png_export');
}
