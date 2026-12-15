"use client";
import { useLanguageDraft } from "./useLanguageDraft";
import { measure } from "@/lib/measurement";
import { transferGeneratorDraft } from "@/lib/generator-draft";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, Lock, Shuffle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadHeadcanonCardPng } from "@/lib/instant-headcanon";
import {
  formatLocalizedPrompt,
  rollLocalizedIdeas,
  type LocaleGeneratorMode,
  type LocaleUiCopy,
} from "@/lib/locales";

interface LocaleGeneratorToolProps {
  ui: LocaleUiCopy;
  heading: string;
  subheading: string;
  initialMode: LocaleGeneratorMode;
  allowModeSwitch?: boolean;
  promptsByMode?: Record<LocaleGeneratorMode, string[]>;
  fixedPrompts?: string[];
}

const DEFAULT_NAMES: Record<LocaleGeneratorMode, { a: string; b: string }> = {
  character: { a: "Gojo Satoru", b: "Geto Suguru" },
  relationship: { a: "Gojo Satoru", b: "Geto Suguru" },
  oc: { a: "Ari", b: "Noah" },
};

export function LocaleGeneratorTool({
  ui,
  heading,
  subheading,
  initialMode,
  allowModeSwitch = false,
  promptsByMode,
  fixedPrompts,
}: LocaleGeneratorToolProps) {
  const { first,setFirst,second,setSecond,fandom,setFandom,mode,setMode } = useLanguageDraft({mode:initialMode});
  const [avoid, setAvoid] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const getPool = (targetMode: LocaleGeneratorMode) =>
    fixedPrompts ?? promptsByMode?.[targetMode] ?? [];

  const getNames = (targetMode: LocaleGeneratorMode) => ({
    a: first.trim() || DEFAULT_NAMES[targetMode].a,
    b: second.trim() || DEFAULT_NAMES[targetMode].b,
  });

  const templates = avoid.length ? avoid : getPool(mode).slice(0, 2);
  const exampleNames = getNames(mode);
  const ideas = templates.map(line => formatLocalizedPrompt(line, exampleNames.a, exampleNames.b));

  const handleModeChange = (nextMode: LocaleGeneratorMode) => {
    setMode(nextMode);
    const pool = getPool(nextMode);
    const names = getNames(nextMode);
    const next = rollLocalizedIdeas(pool, names.a, names.b);
    measure("free_generate_success");
    setAvoid(next.picked);
    setCopiedIndex(null);
  };

  const handleRoll = (event?: React.FormEvent) => {
    event?.preventDefault();
    const pool = getPool(mode);
    const names = getNames(mode);
    const next = rollLocalizedIdeas(pool, names.a, names.b, avoid);
    measure("free_generate_success");
    setAvoid(next.picked);
    setCopiedIndex(null);
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Clipboard may be unavailable.
    }
  };

  const names = getNames(mode);
  const displaySubject = mode === "relationship" ? `${names.a} & ${names.b}` : names.a;
  const aiParams = new URLSearchParams({
    mode,
    ...(first.trim() ? { character: first.trim() } : {}),
    ...(mode === "relationship" && second.trim() ? { secondCharacter: second.trim() } : {}),
    ...(fandom.trim() ? { fandom: fandom.trim() } : {}),
  });

  return (
    <section id="generator" className="locale-generator scroll-mt-20 border-b border-slate-200 bg-slate-50/70 py-12 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            {ui.freeBadge}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {subheading}
          </p>
        </div>

        <div className="locale-excerpt">
          <span className="sample-label">{ui.ideaPrefix} · {ui.modeLabels[mode]}</span>
          <p>{ideas[0]}</p>
          <Link href="/pricing">{({ es: "5 ideas en inglés · 1 crédito · 100 créditos por US$9,90", pt: "5 ideias em inglês · 1 crédito · 100 créditos por US$ 9,90", id: "5 ide dalam bahasa Inggris · 1 kredit · 100 kredit seharga US$9,90" } as Record<string, string>)[ui.langTag.split("-")[0]]}</Link>
        </div>
        {allowModeSwitch && (
          <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={heading}>
            {(["character", "relationship", "oc"] as const).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={mode === item}
                onClick={() => handleModeChange(item)}
                className={`min-h-10 rounded-full px-4 text-sm font-medium transition-colors ${
                  mode === item
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                }`}
              >
                {ui.modeLabels[item]}
              </button>
            ))}
          </div>
        )}

        <form
          action="?"
          onSubmit={handleRoll}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:grid-cols-2 lg:grid-cols-3"
        >
          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              {ui.firstLabel[mode]}
            </span>
            <Input
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              maxLength={80}
              placeholder={ui.firstPlaceholder[mode]}
              className="min-h-11 bg-white dark:bg-slate-900"
            />
          </label>

          {mode === "relationship" && (
            <label className="block text-sm font-medium">
              <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
                {ui.secondLabel}
              </span>
              <Input
                value={second}
                onChange={(e) => setSecond(e.target.value)}
                maxLength={80}
                placeholder={ui.secondPlaceholder}
                className="min-h-11 bg-white dark:bg-slate-900"
              />
            </label>
          )}

          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              {ui.fandomLabel}
            </span>
            <Input
              value={fandom}
              onChange={(e) => setFandom(e.target.value)}
              maxLength={80}
              placeholder={ui.fandomPlaceholder}
              className="min-h-11 bg-white dark:bg-slate-900"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-3">
            <Button type="submit" variant="primary" className="h-auto min-h-11 max-w-full whitespace-normal text-center">
              <Shuffle className="h-4 w-4" />
              {ui.rollButton}
            </Button>
            <Button asChild variant="secondary" className="h-auto min-h-11 max-w-full whitespace-normal text-center">
              <Link href="/#generator" onClick={() => { if (!allowModeSwitch) transferGeneratorDraft(aiParams); }} rel="nofollow" prefetch={false}>
                <Sparkles className="h-4 w-4" />
                {ui.aiUpsellButton}
              </Link>
            </Button>
          </div>
        </form>

        <div className="mt-6 grid grid-cols-1 gap-5 [overflow-wrap:anywhere] lg:grid-cols-3">
          {ideas.map((idea, index) => (
            <article
              key={`${index}-${idea.slice(0, 24)}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  {ui.ideaPrefix} #{index + 1} · {displaySubject}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {idea}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleCopy(idea, index)}
                >
                  {copiedIndex === index ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedIndex === index ? ui.copiedLabel : ui.copyLabel}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    downloadHeadcanonCardPng({
                      characterName: displaySubject,
                      workName: fandom.trim() || undefined,
                      content: idea,
                      badge: ui.cardBadge[mode],
                    })
                  }
                >
                  <Download className="h-3.5 w-3.5" />
                  {ui.savePngLabel}
                </Button>
              </div>
            </article>
          ))}

          <article className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50 p-5 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-900">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                <Lock className="h-3.5 w-3.5" />
                {ui.lockedTitle}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {ui.lockedHints.map((hint) => (
                  <li key={hint} className="rounded-md bg-white/70 px-3 py-1.5 text-xs dark:bg-slate-900/70">
                    {hint}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 pt-3">
              <Button asChild variant="primary" size="sm" className="h-auto min-h-10 w-full whitespace-normal py-2 text-center">
                <Link href="/#generator" onClick={() => { if (!allowModeSwitch) transferGeneratorDraft(aiParams); }} rel="nofollow" prefetch={false}>
                  {ui.lockedCta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
