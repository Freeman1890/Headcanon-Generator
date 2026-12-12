"use client";
import { measure } from "@/lib/measurement";

import Link from "next/link";
import { ArrowRight, Bookmark, Check, Shuffle, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { WritingActions } from "@/components/WritingActions";
import { CAST_SIZES, NAME_LIMIT, SAVED_KEY, SAVED_LIMIT, drawHeadcanon, headcanonKey, readSavedHeadcanons, savedHeadcanonText, type CastSize, type HeadcanonDraw, type RandomHeadcanon } from "@/lib/random-headcanon";

const outlineButton = "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800";

export function RandomHeadcanonTool() {
  const [castSize, setCastSize] = useState<CastSize>(1);
  const [names, setNames] = useState(["", "", "", ""]);
  const [result, setResult] = useState<HeadcanonDraw | null>(null);
  const [saved, setSaved] = useState<RandomHeadcanon[]>([]);
  const [storage, setStorage] = useState<"loading" | "ready" | "unavailable">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = () => {
      try {
        setSaved(readSavedHeadcanons(window.localStorage.getItem(SAVED_KEY)));
        setStorage("ready");
      } catch { setStorage("unavailable"); }
    };
    const timer = window.setTimeout(load, 0);
    const sync = (event: StorageEvent) => { if (event.key === SAVED_KEY || event.key === null) load(); };
    window.addEventListener("storage", sync);
    return () => { window.clearTimeout(timer); window.removeEventListener("storage", sync); };
  }, []);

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

  function persist(change: (current: RandomHeadcanon[]) => RandomHeadcanon[], feedback: string) {
    try {
      const current = readSavedHeadcanons(window.localStorage.getItem(SAVED_KEY));
      const next = change(current);
      if (current === next) {
        setSaved(current);
        return;
      }
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next);
      setMessage(feedback);
    } catch {
      setMessage("Could not update your saved ideas. You can still copy or export the text.");
    }
  }

  const keys = new Set(saved.map(headcanonKey));
  const alreadySaved = result !== null && keys.has(headcanonKey(result));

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
              <button type="button" title={alreadySaved ? "Saved on this device" : "Save on this device"} disabled={alreadySaved || storage !== "ready"} onClick={() => persist(current => {
                const entry = { names: result.names, text: result.text };
                if (current.some(item => headcanonKey(item) === headcanonKey(entry))) return current;
                if (current.length >= SAVED_LIMIT) {
                  setMessage("Your list is full. Export it or remove an idea before saving another.");
                  return current;
                }
                return [entry, ...current];
              }, "Saved on this device.")} className={outlineButton}>{alreadySaved ? <Check aria-hidden className="h-4 w-4 text-emerald-600" /> : <Bookmark aria-hidden className="h-4 w-4" />}{alreadySaved ? "Saved" : "Save"}</button>
            </div>
          </section>}
        </div>
        <p role="status" className={message || storage === "unavailable" ? "mx-auto mt-3 max-w-[45rem] text-sm text-slate-600 dark:text-slate-400" : "sr-only"}>{message || (storage === "unavailable" ? "Saving is unavailable in this browser. You can still copy your ideas." : "")}</p>

        <div className="mx-auto mt-6 max-w-[45rem] border-t border-slate-300 pt-3 text-center dark:border-slate-800">
          <Link href="/#generator" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-indigo-600 dark:text-indigo-300">
            Try the AI generator <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>

    {saved.length > 0 && <section aria-labelledby="saved-headcanons-heading" className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="saved-headcanons-heading" className="text-2xl font-semibold">Saved headcanons</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Saved on this device</p>
        </header>
        <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {saved.map(entry => <li key={headcanonKey(entry)} className="py-4">
            <h3 className="font-semibold [overflow-wrap:anywhere]">{entry.names.join(", ")}</h3>
            <p className="mt-1 leading-relaxed [overflow-wrap:anywhere]">{entry.text}</p>
            <div className="mt-3 flex flex-wrap items-start gap-2">
              <WritingActions text={entry.text} showLabels />
              <button type="button" title="Remove saved idea" onClick={() => persist(current => current.filter(item => headcanonKey(item) !== headcanonKey(entry)), "Removed from saved ideas.")} className={outlineButton}><Trash2 aria-hidden className="h-4 w-4" />Remove</button>
            </div>
          </li>)}
        </ul>
        <div className="border-t border-slate-200 pt-4 dark:border-slate-800"><WritingActions text={savedHeadcanonText(saved)} filename="saved-headcanons.txt" download copyEnabled={false} showLabels /></div>
      </div>
    </section>}
  </>;
}
