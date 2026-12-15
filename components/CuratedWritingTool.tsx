"use client";
import { measure } from "@/lib/measurement";
import { useState } from 'react';
import { IdeaActions } from "./IdeaActions";
import Link from 'next/link';
import { ArrowRight, Shuffle } from 'lucide-react';
import { QUESTIONS, QUESTION_OTHER_CATEGORIES, QUESTION_PRESETS, TROPES, drawItems } from '@/lib/writing-collections';
import { Button } from '@/components/ui/button';
import { WritingActions } from '@/components/WritingActions';

export function CuratedWritingTool({ kind }: { kind: 'questions' | 'trope' }) {
  const bank = kind === 'questions' ? QUESTIONS : TROPES;
  const [category, setCategory] = useState('any');
  const [items, setItems] = useState<typeof bank[number][]>(bank.slice(0, 5));
  const questionCategories = [['any', 'All categories'], ...QUESTION_PRESETS] as const;
  const tropeCategories = [['relationship', 'Relationships'], ['adventure', 'Adventure'], ['mystery', 'Mystery']];
  const selectedOther = QUESTION_OTHER_CATEGORIES.some(([value]) => value === category);
  const categoryLabel = [...questionCategories, ...QUESTION_OTHER_CATEGORIES].find(([value]) => value === category)?.[1];
  const draw = (value: string, previous: readonly string[] = []) => drawItems(bank.filter(item => value === 'any' || item.category === value), 5, previous);
  const choose = (value: string) => {
    if (value === category) return;
    setCategory(value);
    setItems(draw(value));
    measure("free_generate_success");
  };
  const batchText = items.map((item, index) => `${index + 1}. ${'title' in item ? `${item.title}: ` : ''}${item.text}`).join('\n\n');
  return <div id="writing-tool" className="space-y-6">
    <div className={kind === 'questions' ? 'flex flex-wrap items-end gap-3' : 'flex flex-col gap-4 sm:flex-row sm:items-end'}>
      {kind === 'questions' ? <>
        <div role="group" aria-label="Question categories" className="grid w-full grid-cols-2 rounded-md border border-slate-300 sm:w-auto sm:grid-cols-4 dark:border-slate-700">
          {questionCategories.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={value === category} onClick={() => choose(value)} className={`min-h-11 min-w-0 break-words px-3 py-2 text-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 ${value === category ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900'}`}>
              {label}
            </button>
          ))}
        </div>
        <select aria-label="More categories" value={selectedOther ? category : ''} onChange={event => choose(event.target.value)} className="min-h-11 max-w-full rounded-md border border-slate-300 bg-white px-2 text-sm dark:border-slate-700 dark:bg-slate-900">
          <option value="" disabled>More categories</option>
          {QUESTION_OTHER_CATEGORIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </> : <label className="min-w-0 flex-1 text-sm font-medium"><span className="mb-2 block">Trope category</span><select value={category} onChange={event => { setCategory(event.target.value); setItems([]); }} className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-900"><option value="any">All categories</option>{tropeCategories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>}
      <Button type="button" variant="primary" className="min-h-11 whitespace-normal" onClick={() => { setItems(draw(category, items.map(item => item.id))); measure("free_generate_success"); }}><Shuffle aria-hidden="true" className="h-4 w-4 shrink-0" />{kind === 'questions' ? 'Draw 5 questions' : 'Draw 5 tropes'}</Button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3"><p role="status" className="text-sm text-slate-500">{kind === 'questions' ? `${categoryLabel} · ${items.length} questions` : items.length ? `${items.length} selections from the free curated collection` : 'No selections in this category yet.'}</p><WritingActions text={batchText} download filename={`${kind}.txt`} /></div>
    <ol aria-label={kind === 'questions' ? 'Selected questions' : 'Selected tropes'} className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
      {items.map((item, index) => <li key={item.id} className="flex min-w-0 gap-4 py-5"><span className="pt-1 text-sm tabular-nums text-slate-400">{index + 1}</span><div className="min-w-0 flex-1">{'title' in item && <h2 className="mb-2 text-lg font-semibold">{item.title}</h2>}<p className="leading-relaxed">{item.text}</p><IdeaActions compact idea={{name:kind==='questions'?'My OC':'My character',mode:kind==='questions'?'oc':'character',text:item.text,folder:kind==='questions'?'OC questions':'Tropes'}}/></div><WritingActions text={`${'title' in item ? `${item.title}: ` : ''}${item.text}`} /></li>)}
    </ol>
    {kind === 'questions' && <Link href="/oc-headcanon-generator" className="inline-flex min-h-11 items-center gap-2 font-medium text-indigo-600 hover:underline dark:text-indigo-400">
      Turn your answers into an OC headcanon <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </Link>}
  </div>;
}
