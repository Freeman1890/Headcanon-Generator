import { shelves, settings, type ShelfEntry } from './reading-shelf';
import type { GenerationTone, RelationshipKind } from '../commerce/src/config/generation-options';

export const owners: Record<string, string> = {
  'raiden-shogun': 'genshin-impact',
  'gojo-satoru': 'jujutsu-kaisen',
  'anya-forger': 'spy-x-family',
  stelle: 'honkai-star-rail',
  tanjiro: 'demon-slayer',
  astarion: 'baldurs-gate-3',
  shadowheart: 'baldurs-gate-3',
  gale: 'baldurs-gate-3',
  'geto-suguru': 'jujutsu-kaisen',
  'megumi-fushiguro': 'jujutsu-kaisen',
  satosugu: 'jujutsu-kaisen',
  zhongli: 'genshin-impact',
  furina: 'genshin-impact',
  wanderer: 'genshin-impact',
  aventurine: 'honkai-star-rail',
  sunday: 'honkai-star-rail',
  kafka: 'honkai-star-rail',
  alastor: 'hazbin-hotel',
  'angel-dust': 'hazbin-hotel',
  'draco-malfoy': 'harry-potter',
  'sirius-black': 'harry-potter',
  'percy-jackson': 'percy-jackson',
  jinx: 'arcane',
  caitvi: 'arcane',
  'leon-kennedy': 'resident-evil',
  sans: 'undertale',
  'shadow-the-hedgehog': 'sonic-the-hedgehog',
  'levi-ackerman': 'attack-on-titan',
  'dazai-osamu': 'bungou-stray-dogs',
  'ghost-simon-riley': 'call-of-duty',
};
export const pairs: Record<string, [string, string]> = {
  satosugu: ['Gojo Satoru', 'Geto Suguru'],
  caitvi: ['Caitlyn', 'Vi'],
};
export const readingStyles = ['Funny', 'Fluff', 'Angst', 'Daily life'];
export const readingStyle = (index: number) => readingStyles[Math.floor(index / 2) % 4];
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '');
export const matches = (item: ShelfEntry, s: string) =>
  !!fold(s) && [item.name, ...item.alias].some((t) => fold(t) === fold(s));
export const entriesFor = (world: string) => Object.keys(owners).filter((id) => owners[id] === world);
export function shelfIdea(id: string, index: number) {
  const story = shelves[id],
    work = settings[owners[id]],
    pair = pairs[id];
  return {
    name: pair?.[0] ?? story.name,
    second: pair?.[1],
    fandom: work.name,
    text: story.lines[index],
    tone: ['funny', 'fluff', 'angst', 'daily'][Math.floor(index / 2) % 4] as GenerationTone,
    dynamic: (pair ? 'romance' : 'any') as RelationshipKind,
  };
}
export function identify(first: string, second: string, work: string, mode: string, dynamic?: string) {
  const world = Object.keys(settings).find((key) => matches(settings[key], work));
  if (mode === 'oc' || (work && !world)) return {};
  const id = Object.keys(shelves).find((key) => {
    if (world && owners[key] !== world) return false;
    if (mode === 'relationship') {
      if (dynamic === 'friendship' || dynamic === 'rivals') return false;
      const p = pairs[key];
      if (!p) return false;
      const matchName = (n: string, v: string) =>
        fold(n) === fold(v) ||
        (n === 'Caitlyn' && ['cait', 'caitlynkiramman'].includes(fold(v))) ||
        Object.keys(shelves).some(
          (k) => !pairs[k] && owners[k] === owners[key] && matches(shelves[k], n) && matches(shelves[k], v),
        );
      return (
        (matchName(p[0], first) && matchName(p[1], second)) ||
        (matchName(p[0], second) && matchName(p[1], first))
      );
    }
    return matches(shelves[key], first);
  });
  return { id, world: id ? owners[id] : world };
}
