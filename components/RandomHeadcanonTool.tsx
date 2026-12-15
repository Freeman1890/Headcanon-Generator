"use client";
import { measure } from "@/lib/measurement";

import Link from "next/link";
import {ArrowRight,Shuffle} from 'lucide-react';
import {useState,useEffect,type FormEvent} from 'react';
import {IdeaActions,useBook} from './IdeaActions';
import { Input } from "@/components/ui/input";
import { WritingActions } from "@/components/WritingActions";
import { CAST_SIZES, NAME_LIMIT, drawHeadcanon, type CastSize, type HeadcanonDraw } from '@/lib/random-headcanon';

export function RandomHeadcanonTool() {
  const [castSize, setCastSize] = useState<CastSize>(1);
  const [names, setNames] = useState(["", "", "", ""]);
  const [ready,setReady] = useState(false);
  const storageKey = "headcanon-tool-draft:random-headcanon-generator";
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const draft = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
        const cast = [draft.characterName,draft.secondCharacter,draft.third,draft.fourth];
        setNames(cast.map(value => typeof value === "string" ? value.slice(0,NAME_LIMIT) : ""));
        if (CAST_SIZES.includes(draft.size)) setCastSize(draft.size);
        setReady(true);
      } catch { /* Keep the randomizer usable without storage. */ }
    },0);
    return () => clearTimeout(timer);
  },[]);
  useEffect(() => {
    if (!ready) return;
    try {
      const draft = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
      sessionStorage.setItem(storageKey,JSON.stringify({...draft,characterName:names[0],secondCharacter:names[1],third:names[2],fourth:names[3],size:castSize}));
    } catch { /* Keep current names in memory. */ }
  },[names,castSize,ready]);
  const [result, setResult] = useState<HeadcanonDraw | null>(null);
  const saved=useBook()?.filter(n=>n.folder==='Random')||[];
  const [message,setMessage]=useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(drawHeadcanon(castSize, names, result?.patternIndex));
    measure("free_generate_success");
    setMessage("");
  }

  function changeSize(size: CastSize) {
    if (size === castSize) return;
    setCastSize(size);
    setResult(null);
    setMessage("");
  }

  return <>
    <section className="relative bg-slate-50 dark:bg-slate-950">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25" style={{
        backgroundImage: "linear-gradient(rgba(99,102,241,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,.12) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />
      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-16">
        <header className="text-center">
          <h1 className="text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-slate-50">Random Headcanon Generator</h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">Free <span aria-hidden>&middot;</span> No sign-in <span aria-hidden>&middot;</span> No AI</p>
        </header>
        <form action="?" data-generator="true" className="mx-auto mt-7 max-w-[45rem] space-y-5 sm:mt-9 sm:space-y-6" onSubmit={submit}>
          <fieldset className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
            <legend className="sr-only">Cast size</legend>
            <span aria-hidden className="shrink-0 text-sm font-semibold">Cast size</span>
            <div className="grid min-w-32 max-w-sm flex-1 grid-cols-4 rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
              {CAST_SIZES.map(size => <button key={size} type="button" aria-pressed={castSize === size} onClick={() => changeSize(size)} className={`relative min-h-11 first:rounded-l-[7px] last:rounded-r-[7px] [&+&]:border-l [&+&]:border-slate-200 dark:[&+&]:border-slate-700 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 ${castSize === size ? "bg-indigo-100 font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}>{size}</button>)}
            </div>
          </fieldset>
          <div className={`grid gap-3 sm:gap-4 ${castSize === 2 ? "sm:grid-cols-2" : castSize === 3 ? "sm:grid-cols-3" : castSize === 4 ? "sm:grid-cols-2 md:grid-cols-4" : ""}`}>
            {names.slice(0, castSize).map((name, index) => <label key={index} className="min-w-0">
              <span className="mb-1.5 block text-sm font-semibold">{castSize === 1 ? "Character name" : `Character ${index + 1}`}</span>
              <Input maxLength={NAME_LIMIT} value={name} placeholder={`Character ${String.fromCharCode(65 + index)}`} onChange={event => {
                const value = event.target.value;
                setNames(current => current.map((existing, i) => i === index ? value : existing));
              }} className="min-h-11 border-slate-300 text-base focus-visible:ring-indigo-600 dark:border-slate-700 dark:bg-slate-900" />
            </label>)}
          </div>
          <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            <Shuffle aria-hidden className="h-5 w-5" />{result ? "Draw again" : "Draw a headcanon"}
          </button>
        </form>

        <div aria-live="polite" className="mx-auto max-w-[45rem]">
          {result && <section aria-labelledby="random-result-heading" className="mt-6 rounded-lg border border-slate-300 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 id="random-result-heading" className="text-xl font-semibold">Your headcanon</h2>
            <p className="mt-2 leading-relaxed [overflow-wrap:anywhere]">{result.text}</p>
            <div className="mt-4 flex flex-wrap items-start gap-2">
              <WritingActions text={result.text} showLabels />
              <IdeaActions idea={{name:result.names[0],second:result.names[1],cast:result.names.length>2?result.names:undefined,text:result.text,folder:'Random'}}/>
            </div>
          </section>}
        </div>
        <p role="status" className={message ? "mx-auto mt-3 max-w-[45rem] text-sm text-slate-600 dark:text-slate-400" : "sr-only"}>{message}</p>

        <div className="mx-auto mt-6 max-w-[45rem] border-t border-slate-300 pt-3 text-center dark:border-slate-800">
          <Link href="/#generator" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-indigo-600 dark:text-indigo-300">
            Try the AI generator <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>

    {saved.length>0&&<p className="py-8 text-center"><Link href="/my-headcanons" className="text-indigo-600 underline">Saved headcanons ({saved.length}) · Open notebook</Link></p>}
  </>;
}
