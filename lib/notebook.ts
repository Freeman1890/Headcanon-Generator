import type { GenerationOptions, GenerationMode } from '../commerce/src/config/generation-options';
import { readSavedHeadcanons, SAVED_KEY } from './random-headcanon';
import { emptyWorksheet, type Worksheet } from './writing-collections';

export type Idea = {
  name: string;
  second?: string;
  fandom?: string;
  text: string;
  mode?: GenerationMode;
  tone?: GenerationOptions['tone'];
  dynamic?: GenerationOptions['relationshipKind'];
  context?: string;
  canon?: GenerationOptions['canon'];
  folder?: string;
  notes?: string;
  cast?: string[];
};
export type Note = Idea & { id: string; sheet?: Worksheet };
export const bookKey = 'hc-notebook-v1';
const changed = 'hc-notebook';
export const titleOf = (idea: Idea) =>
  idea.cast?.length ? idea.cast.join(', ') : [idea.name, idea.second].filter(Boolean).join(' & ');
export const identity = (idea: Idea) => JSON.stringify([titleOf(idea), idea.fandom || '', idea.text.trim()]);
const empty: Note[] = [];
let snapshot: Note[] = empty;
let fingerprint: string | undefined;
export function readBook(): Note[] {
  const raw = localStorage.getItem(bookKey);
  const old = raw === null ? localStorage.getItem(SAVED_KEY) : null;
  if (fingerprint === (raw ?? 'old:' + old)) return snapshot;
  const list: Note[] =
    raw === null
      ? readSavedHeadcanons(old).map(({ names, text }, i) => ({
          name: names[0],
          second: names[1],
          cast: names.length > 2 ? names : undefined,
          text,
          id: 'saved-' + i,
          folder: 'Random',
        }))
      : JSON.parse(raw);
  if (
    !Array.isArray(list) ||
    list.some(
      (item) =>
        typeof item?.text !== 'string' || typeof item.id !== 'string' || typeof item.name !== 'string',
    )
  )
    throw Error('Storage cannot be read');
  snapshot = list;
  fingerprint = raw ?? 'old:' + old;
  return snapshot;
}
export function snapshotBook() {
  try {
    return readBook();
  } catch {
    return null;
  }
}
export const serverBook = () => empty;
export function subscribeBook(sync: () => void) {
  window.addEventListener(changed, sync);
  window.addEventListener('storage', sync);
  return () => {
    window.removeEventListener(changed, sync);
    window.removeEventListener('storage', sync);
  };
}
export function storeBook(next: Note[]) {
  localStorage.setItem(bookKey, JSON.stringify(next));
  window.dispatchEvent(new Event(changed));
}
export function saveIdea(idea: Idea, withSheet = false) {
  const list = readBook();
  const prior = list.find((n) => identity(n) === identity(idea));
  const entry: Note = prior ? { ...prior } : { ...idea, id: crypto.randomUUID() };
  if (withSheet && !entry.sheet)
    entry.sheet = {
      ...emptyWorksheet(),
      name: [titleOf(entry), entry.fandom].filter(Boolean).join(' · '),
      detail: entry.text,
    };
  if (!prior || entry.sheet !== prior.sheet) storeBook([entry, ...list.filter((n) => n.id !== entry.id)]);
  return entry;
}
export function updateSheet(id: string, sheet: Worksheet) {
  const list = readBook();
  if (!list.some((note) => note.id === id)) throw Error('Missing draft');
  storeBook(list.map((note) => (note.id === id ? { ...note, sheet } : note)));
}
export function openIdea(idea: Idea, target: 'scene' | 'similar' | 'sheet') {
  if (target === 'sheet') {
    const note = saveIdea(idea, true);
    const targetUrl = new URL('/headcanon-template', location.origin);
    targetUrl.hash = 'note-' + encodeURIComponent(note.id);
    const samePage = location.pathname === targetUrl.pathname;
    window.location.assign(targetUrl.toString());
    if (samePage) window.location.reload();
    return;
  }
  const scene = target === 'scene';
  const key = scene ? 'headcanon-writing-draft:scenario' : 'headcanon-input-draft';
  if (sessionStorage.getItem(scene ? 'headcanon-writing-pending:scenario' : 'headcanon-pending-request'))
    throw Error('Check your pending request before starting another.');
  const common = {
    tone: idea.tone || 'any',
    mode: idea.second ? 'relationship' : idea.mode || 'character',
    canon: idea.canon || 'open',
    context: [idea.context, idea.cast?.length ? 'Cast: ' + idea.cast.join(', ') : '', idea.text.slice(240)]
      .filter(Boolean)
      .join('\n'),
  };
  if (common.context.length > 600) throw Error('This idea is long. Shorten a copy in My Headcanons first.');
  const draft = scene
    ? {
        ...common,
        name: idea.name,
        second: idea.second || '',
        fandom: idea.fandom || '',
        dynamic: idea.dynamic || 'any',
        brief: idea.text.slice(0, 240),
      }
    : {
        ...common,
        characterName: idea.name,
        secondCharacter: idea.second || '',
        workName: idea.fandom || '',
        relationshipKind: idea.dynamic || 'any',
        scenario: idea.text.slice(0, 240),
      };
  // Keep an existing continuation recoverable if the user moves between ideas.
  const prev = sessionStorage.getItem(key + ':idea');
  if (prev && prev !== JSON.stringify(draft)) sessionStorage.setItem(key + ':previous', prev);
  // Route imported drafts to a separate tab-local slot, keeping regular drafts intact.
  sessionStorage.setItem(key + ':idea', JSON.stringify(draft));
  window.location.assign(scene ? '/scenario-headcanon-generator#continue-idea' : '/#continue-idea');
  if (location.pathname === (scene ? '/scenario-headcanon-generator' : '/')) window.location.reload();
}
