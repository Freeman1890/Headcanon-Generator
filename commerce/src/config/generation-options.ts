export const RELATIONSHIP_KINDS = ['any', 'friendship', 'romance', 'rivals'] as const;
export const GENERATION_TONES = [
  'any',
  'fluff',
  'funny',
  'angst',
  'chaotic',
  'romantic',
  'daily',
  'comfort',
  'slow',
] as const;
export type GenerationMode = 'character' | 'relationship' | 'oc';
export const GENERATION_KINDS = ['headcanon', 'scenario', 'dialogue', 'plot'] as const;
export type GenerationKind = (typeof GENERATION_KINDS)[number];
export type RelationshipKind = (typeof RELATIONSHIP_KINDS)[number];
export type GenerationTone = (typeof GENERATION_TONES)[number];
export type GenerationOptions = {
  relationshipKind: RelationshipKind;
  tone: GenerationTone;
  scenario: string;
  canon?: 'open' | 'canon' | 'au';
  context?: string;
};
export const DEFAULT_GENERATION_OPTIONS: GenerationOptions = {
  relationshipKind: 'any',
  tone: 'any',
  scenario: '',
};

export const toneLabels: Record<GenerationTone, string> = {
  any: 'Any tone',
  fluff: 'Fluff',
  funny: 'Funny',
  angst: 'Angst',
  chaotic: 'Chaotic',
  romantic: 'Romantic',
  daily: 'Slice of life',
  comfort: 'Hurt / Comfort',
  slow: 'Slow burn',
};
export const toneInstructions: Record<GenerationTone, string> = {
  any: '',
  fluff:
    'Use a warm, low-stakes fluff tone. Avoid tragedy, injury, death, humiliation, and forced emotional speeches.',
  funny: 'Use dry character-specific comedy with a small payoff.',
  angst: 'Show restrained emotional conflict through an ordinary choice.',
  chaotic: 'Let an everyday misunderstanding snowball into playful chaos.',
  romantic: 'Use quiet, age-appropriate affection. Friendship and rivalry settings always stay platonic.',
  daily: 'Show ordinary routines and one lived-in sensory detail.',
  comfort: 'Follow a small emotional setback with a practical act of care.',
  slow: 'Show trust developing gradually. No instant confessions. Respect platonic settings.',
};
