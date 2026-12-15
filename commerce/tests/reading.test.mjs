import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeInput, generationPrompt } from '../src/server/text-generation.ts';
import { GENERATION_TONES } from '../src/config/generation-options.ts';
import reading from '../../lib/reading.ts';
import collections from '../../lib/reading-shelf.ts';
import instant from '../../lib/instant-headcanon.ts';
import notebook from '../../lib/notebook.ts';
import drafts from '../../lib/generator-draft.ts';

const { identify, owners, pairs, shelfIdea } = reading;
const { shelves, settings } = collections;
const { characterPool, generateInstantPreview, downloadHeadcanonCardPng } = instant;

test('all 28 fandoms offer two fresh rolls and every collection has at least 15 distinct ideas', () => {
  assert.equal(Object.keys(settings).length, 28);
  assert.equal(Object.keys(shelves).length, 30);
  for (const [slug, work] of Object.entries(settings)) {
    assert.equal(new Set(work.lines).size, 4, slug);
    const input = { characterName: 'Mira', workName: work.name, mode: 'character' };
    const roll = generateInstantPreview(input);
    const again = generateInstantPreview(input, roll.templates);
    assert.equal(new Set([...roll.templates, ...again.templates]).size, 4, slug);
    assert.equal(roll.preview.source, work.name + ' collection');
  }
  for (const [slug, entry] of Object.entries(shelves)) {
    const work = settings[owners[slug]].name;
    assert.equal(identify(entry.name, '', work, 'character').id, slug);
    assert.ok(characterPool(slug).length >= 15, slug);
    for (const tone of GENERATION_TONES) {
      const input = { characterName: entry.name, workName: work, mode: 'character', tone };
      const roll = generateInstantPreview(input);
      const again = generateInstantPreview(input, roll.templates);
      assert.equal(new Set([...roll.templates, ...again.templates]).size, 4, slug);
      assert.equal(roll.preview.source, entry.name + ' collection');
      if (pairs[slug]) assert.equal(roll.preview.input.secondCharacter, pairs[slug][1]);
    }
  }
});

test('aliases and reversed pairings respect world, OC and non-romantic restrictions', () => {
  assert.equal(identify('Satoru Gojo', '', 'JJK', 'character').id, 'gojo-satoru');
  assert.equal(identify('SatoSugu', '', 'JJK', 'character').id, 'satosugu');
  assert.equal(identify('Vi', 'Cait', 'Arcane', 'relationship').id, 'caitvi');
  assert.equal(identify('Geto', 'Gojo', 'JJK', 'relationship').id, 'satosugu');
  assert.equal(identify('Geto', 'Gojo', 'JJK', 'relationship', 'friendship').id, undefined);
  assert.equal(identify('Geto', 'Gojo', 'JJK', 'relationship', 'rivals').id, undefined);
  assert.equal(identify('Gojo', '', 'Genshin', 'character').id, undefined);
  assert.deepEqual(identify('Gojo', '', 'JJK', 'oc'), {});
  assert.deepEqual(identify('Gojo', '', 'Other world', 'character'), {});
  const result = generateInstantPreview({
    characterName: 'Gojo',
    workName: 'JJK',
    mode: 'character',
    tone: 'funny',
    scenario: 'A late bus',
  });
  assert.ok(result.preview.unlocked.every((t) => t.includes('A late bus')));
  assert.deepEqual(result.templates, shelves['gojo-satoru'].lines.slice(0, 2));
});

test('similar rolls never reprint the source headcanon or turn it into a scene prefix', () => {
  const idea = shelfIdea('satosugu', 2);
  const input = {
    characterName: idea.name,
    secondCharacter: idea.second,
    workName: idea.fandom,
    mode: 'relationship',
    tone: idea.tone,
    scenario: idea.text,
    similar: true,
  };
  let previous = [];
  for (let i = 0; i < 10; i++) {
    const result = generateInstantPreview(input, previous);
    assert.equal(result.preview.unlocked.length, 2);
    assert.ok(
      result.preview.unlocked.every((line) => !line.includes(idea.text) && !line.includes('Scene hook')),
    );
    previous = result.templates;
  }
});

test('story rules reach the AI prompt, invalid inputs are rejected before billing', () => {
  for (const tone of GENERATION_TONES) {
    const input = normalizeInput({ characterName: 'Mira', canon: 'au', context: 'Only chapter one', tone });
    assert.match(generationPrompt(input), /alternate setting/);
    assert.match(generationPrompt(input), /Only chapter one/);
  }
  assert.match(
    generationPrompt(normalizeInput({ characterName: 'Mira', canon: 'canon' })),
    /established events/,
  );
  for (const extra of [
    { canon: 'wrong' },
    { context: 'a'.repeat(601) },
    { mode: 'relationship', secondCharacter: 'Rowan', relationshipKind: 'friendship', tone: 'romantic' },
  ]) {
    assert.throws(() => normalizeInput({ characterName: 'Mira', ...extra }));
  }
});

test('legacy saves, deduplication, separate worksheets and private scene and similar drafts', () => {
  const storage = () => {
    const values = new Map();
    return {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    };
  };
  const local = storage(),
    session = storage(),
    routes = [];
  const loc = { pathname: '/fandoms', origin: 'http://localhost', assign: (url) => routes.push(url) };
  Object.assign(globalThis, {
    localStorage: local,
    sessionStorage: session,
    location: loc,
    window: { location: loc, dispatchEvent() {} },
  });
  const { saveIdea, updateSheet, readBook, openIdea, bookKey } = notebook;
  local.setItem(
    'headcanon-random-saved-v1',
    JSON.stringify([{ names: ['Mira', 'Rowan'], text: 'A missed train.' }]),
  );
  assert.equal(readBook()[0].second, 'Rowan');
  const idea = { ...shelfIdea('satosugu', 2), canon: 'au', context: 'Old classmates' };
  const first = saveIdea(idea, true);
  assert.equal(saveIdea(idea).id, first.id);
  const other = saveIdea(shelfIdea('stelle', 1), true);
  updateSheet(first.id, { ...first.sheet, scene: 'Rain' });
  assert.equal(readBook().length, 3);
  assert.equal(readBook().find((n) => n.id === other.id).sheet.scene, '');
  session.setItem('headcanon-input-draft', 'original');
  openIdea(idea, 'scene');
  openIdea(idea, 'similar');
  const scene = JSON.parse(session.getItem('headcanon-writing-draft:scenario:idea'));
  assert.equal(scene.second, 'Geto Suguru');
  assert.equal(scene.tone, 'fluff');
  assert.equal(scene.dynamic, 'romance');
  assert.equal(scene.brief, idea.text);
  const draft = drafts.readGeneratorDraft('', JSON.parse(session.getItem('headcanon-input-draft:idea')));
  assert.equal(draft.canon, 'au');
  assert.equal(draft.context, idea.context);
  assert.equal(draft.scenario, idea.text);
  assert.equal(session.getItem('headcanon-input-draft'), 'original');
  assert.ok(routes.every((url) => !url.includes('Gojo') && !url.includes('?')));
  local.setItem(bookKey, 'bad json');
  assert.throws(() => saveIdea(idea));
  assert.equal(local.getItem(bookKey), 'bad json');
});

test('three share card themes render the complete text without creating a download', () => {
  globalThis.document = {
    createElement() {
      throw Error('Unexpected download');
    },
  };
  for (const theme of ['midnight', 'forest', 'berry']) {
    const lines = [];
    const ctx = new Proxy(
      {
        measureText: (word) => ({ width: word.length * 16 }),
        fillText: (text) => lines.push(text),
        createLinearGradient: () => ({ addColorStop() {} }),
        createRadialGradient: () => ({ addColorStop() {} }),
      },
      { get: (object, prop) => object[prop] ?? (() => {}) },
    );
    const canvas = { getContext: () => ctx };
    const content = 'river '.repeat(120) + 'lastword';
    downloadHeadcanonCardPng({ characterName: 'Mira', content, theme, renderTo: canvas });
    assert.equal(canvas.width, 1080);
    assert.equal(canvas.height, 1350);
    assert.ok(lines.includes('Mira'));
    assert.ok(lines.some((line) => line.includes('lastword')));
  }
});
