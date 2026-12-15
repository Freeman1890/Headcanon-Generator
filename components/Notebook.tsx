'use client';
import { useEffect, useState } from 'react';
import { Bookmark, Download, Plus, Search, Undo2 } from 'lucide-react';
import Link from 'next/link';
import { IdeaActions, useBook } from './IdeaActions';
import { type Note, storeBook, readBook, titleOf, identity } from '@/lib/notebook';
import { worksheetText } from '@/lib/writing-collections';
const tabs = ['All saved', 'Characters', 'Ships & pairs', 'Collections', 'Writing drafts'];
export function Notebook() {
  const list = useBook();
  const [tab, setTab] = useState(0),
    [query, setQuery] = useState(''),
    [filter, setFilter] = useState('');
  const [edit, setEdit] = useState<Note | null>(null),
    [removed, setRemoved] = useState<Note | null>(null);
  const [error, setError] = useState('');
  const [dynamic, setDynamic] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!location.hash.startsWith('#edit-')) return;
      try {
        const note = readBook().find((n) => n.id === location.hash.slice(6));
        if (note) setEdit(note);
        history.replaceState(null, '', location.pathname);
      } catch {
        setError('Could not open this note. Check browser storage.');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  const items = list || [];
  const related =
    edit &&
    items.find(
      (n) => n.id !== edit.id && n.notes && titleOf(n) === titleOf(edit) && n.fandom === edit.fandom,
    );
  const base = items.filter((i) =>
    tab === 1 ? !i.second : tab === 2 ? !!i.second : tab === 4 ? !!i.sheet : true,
  );
  const group = (n: Note) =>
    tab === 3 ? n.folder || 'Unfiled' : tab === 1 || tab === 2 ? titleOf(n) : n.fandom || 'Other';
  const shown = base.filter(
    (n) =>
      (tab !== 2 || !dynamic || (n.dynamic || 'any') === dynamic) &&
      (!filter || group(n) === filter) &&
      [titleOf(n), n.fandom, n.text, n.folder, n.notes, n.sheet?.scene]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const groups = Array.from(new Set(base.map(group))).sort();
  function commit(change: (rows: Note[]) => Note[]) {
    try {
      storeBook(change(readBook()));
      setError('');
      return true;
    } catch {
      setError('Could not save. Check browser storage and try again.');
      return false;
    }
  }
  function exportText() {
    const text = shown
      .map((n) =>
        [
          titleOf(n),
          n.fandom,
          n.folder,
          n.second ? n.dynamic : '',
          n.text,
          n.context,
          n.notes,
          n.sheet ? worksheetText(n.sheet, n.mode === 'oc') : '',
        ]
          .filter(Boolean)
          .join('\n'),
      )
      .join('\n\n***\n\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    a.download = 'my-headcanons.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  return (
    <main className="hc-page" data-clarity-mask="true">
      <div className="hc-wrap">
        <div className="hc-kicker">
          <Bookmark size={16} /> Private notebook
        </div>
        <h1>My Headcanons</h1>
        <p className="hc-intro">
          Saved in this browser only. Download a copy before switching devices or clearing site data.
        </p>
        <div className="hc-toolbar">
          <button
            className="hc-primary"
            onClick={() => setEdit({ id: crypto.randomUUID(), name: '', text: '' })}
          >
            <Plus />
            New idea
          </button>
          <button disabled={!shown.length} onClick={exportText}>
            <Download />
            Export {shown.length} as text
          </button>
        </div>
        <div className="hc-tabs">
          {tabs.map((t, i) => (
            <button
              key={t}
              aria-pressed={tab === i}
              onClick={() => {
                setTab(i);
                setFilter('');
                setDynamic('');
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="hc-toolbar">
          <label className="hc-search">
            <Search />
            <input
              aria-label="Search saved ideas"
              placeholder="Search saved ideas"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select aria-label="Filter items" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">
              All {tab === 3 ? 'collections' : tab === 1 ? 'characters' : tab === 2 ? 'pairs' : 'fandoms'}
            </option>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          {tab === 2 && (
            <select
              value={dynamic}
              aria-label="Filter relationship"
              onChange={(e) => setDynamic(e.target.value)}
            >
              <option value="">All relationships</option>
              <option value="romance">Romance</option>
              <option value="friendship">Friendship</option>
              <option value="rivals">Rivals</option>
              <option value="any">Unspecified</option>
            </select>
          )}
        </div>
        {removed && (
          <div className="hc-toolbar" role="status">
            Removed from your notebook.
            <button
              onClick={() => {
                if (commit((rows) => [removed, ...rows.filter((n) => n.id !== removed.id)])) setRemoved(null);
              }}
            >
              <Undo2 />
              Undo
            </button>
          </div>
        )}
        {(error || !list) && (
          <p role="alert">
            {error || 'Saved notes are unavailable in this browser. No data has been replaced.'}
          </p>
        )}
        {edit && (
          <form
            className="hc-edit"
            action="?"
            onSubmit={(e) => {
              e.preventDefault();
              if (!edit.name.trim() || !edit.text.trim()) {
                setError('Add a character and an idea.');
                return;
              }
              if (items.some((n) => n.id !== edit.id && identity(n) === identity(edit))) {
                setError('This idea already exists.');
                return;
              }
              const updated = {
                ...edit,
                name: edit.name.trim(),
                second: edit.second?.trim() || undefined,
                fandom: edit.fandom?.trim() || undefined,
                folder: edit.folder?.trim() || undefined,
                mode: edit.second
                  ? ('relationship' as const)
                  : edit.mode === 'oc'
                    ? ('oc' as const)
                    : ('character' as const),
                dynamic: edit.second ? edit.dynamic : ('any' as const),
              };
              if (
                commit((rows) => [
                  { ...updated, sheet: rows.find((n) => n.id === updated.id)?.sheet },
                  ...rows.filter((n) => n.id !== updated.id),
                ])
              ) {
                setEdit(null);
                setFilter('');
                setQuery('');
                setTab(0);
              }
            }}
          >
            <h2 className="col-span-full">Edit your idea</h2>
            {(['name', 'second', 'fandom', 'folder', 'text', 'notes'] as const).map((field, i) => (
              <label key={field} className={i > 3 ? 'col-span-full' : ''}>
                {['Character', 'Second character', 'Fandom', 'Collection', 'Headcanon', 'Character notes'][i]}
                {i < 4 ? (
                  <input
                    required={i === 0}
                    maxLength={80}
                    value={edit[field] || ''}
                    onChange={(e) =>
                      setEdit({ ...edit, [field]: e.target.value, cast: i < 2 ? undefined : edit.cast })
                    }
                  />
                ) : (
                  <textarea
                    required={i === 4}
                    rows={3}
                    maxLength={i === 4 ? 1500 : 600}
                    value={edit[field] || ''}
                    onChange={(e) => setEdit({ ...edit, [field]: e.target.value })}
                  />
                )}
              </label>
            ))}
            {edit.second ? (
              <label className="hc-toolbar">
                Relationship
                <select
                  value={edit.dynamic || 'any'}
                  onChange={(e) => {
                    const d = e.target.value as Note['dynamic'];
                    setEdit({
                      ...edit,
                      dynamic: d,
                      tone:
                        edit.tone === 'romantic' && (d === 'friendship' || d === 'rivals')
                          ? 'any'
                          : edit.tone,
                    });
                  }}
                >
                  <option value="any">Unspecified</option>
                  <option value="romance">Romance</option>
                  <option value="friendship">Friendship</option>
                  <option value="rivals">Rivals</option>
                </select>
              </label>
            ) : (
              <label className="hc-toolbar">
                Character type
                <select
                  value={edit.mode === 'oc' ? 'oc' : 'character'}
                  onChange={(e) => setEdit({ ...edit, mode: e.target.value === 'oc' ? 'oc' : 'character' })}
                >
                  <option value="character">Existing character</option>
                  <option value="oc">Original character</option>
                </select>
              </label>
            )}
            <div className="hc-toolbar col-span-full">
              {related && !edit.notes && (
                <button type="button" onClick={() => setEdit({ ...edit, notes: related.notes })}>
                  Reuse notes for {titleOf(edit)}
                </button>
              )}
              <button className="hc-primary">Save changes</button>
              <button
                type="button"
                onClick={() => {
                  setEdit(null);
                  setError('');
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {!shown.length && !edit && (
          <section className="hc-empty">
            <h2>{items.length ? 'No matching ideas yet' : 'Your first idea starts here'}</h2>
            <Link href="/fandoms">Browse fandom headcanons →</Link>
          </section>
        )}
        <div className="hc-grid">
          {shown.map((n) => (
            <article className="hc-tile" key={n.id}>
              <small>
                {[n.fandom, n.folder, n.second && n.dynamic !== 'any' ? n.dynamic : '']
                  .filter(Boolean)
                  .join(' · ') || 'My notebook'}
              </small>
              <h3>{titleOf(n)}</h3>
              <p>{n.text}</p>
              {n.notes && <div className="hc-meta">{n.notes}</div>}
              {n.sheet && (
                <Link className="hc-more" href={'/headcanon-template#note-' + n.id}>
                  Open writing draft →
                </Link>
              )}
              <IdeaActions
                idea={{ ...n, context: [n.context, n.notes].filter(Boolean).join('\n') }}
                hideSave
              />
              <div className="hc-toolbar">
                <button
                  onClick={() => {
                    setEdit(n);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                >
                  Edit & organize
                </button>
                <button
                  onClick={() => {
                    if (commit((rows) => rows.filter((i) => i.id !== n.id))) {
                      setRemoved(n);
                      if (edit?.id === n.id) setEdit(null);
                    }
                  }}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
