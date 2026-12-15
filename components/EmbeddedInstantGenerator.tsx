"use client";
import { useLanguageDraft } from "./useLanguageDraft";
import { Tones } from "@/components/StorySettings";
import { IdeaActions } from "./IdeaActions";
import { measure } from "@/lib/measurement";
import { transferGeneratorDraft } from "@/lib/generator-draft";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, Lock, Shuffle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GenerationMode } from "@/lib/commerce";
import type { GenerationTone, RelationshipKind } from "@/commerce/src/config/generation-options";
import {
  downloadHeadcanonCardPng,
  generateInstantPreview,
  type InstantPreviewResult,
} from "@/lib/instant-headcanon";

export function EmbeddedInstantGenerator({
  mode,
  defaultFirst = "",
  defaultSecond = "",
  defaultFandom = "",
  defaultDynamic = "any",
  defaultTone = "any",
  heading,
  subheading,
}: {
  mode: GenerationMode;
  defaultFirst?: string;
  defaultSecond?: string;
  defaultFandom?: string;
  defaultDynamic?: RelationshipKind;
  defaultTone?: GenerationTone;
  heading: string;
  subheading: string;
}) {
  const { first,setFirst,second,setSecond,fandom,setFandom } = useLanguageDraft({first:defaultFirst,second:defaultSecond,fandom:defaultFandom,mode});
  const [dynamic, setDynamic] = useState<RelationshipKind>(defaultDynamic);
  const [tone, setTone] = useState<GenerationTone>(defaultTone);
  const [lastTemplates, setLastTemplates] = useState<string[]>([]);
  const [preview, setPreview] = useState<InstantPreviewResult>(() =>
    generateInstantPreview(
      {
        characterName: defaultFirst.trim() || (mode === "relationship" ? "Character A" : "Your Character"),
        secondCharacter: mode === "relationship" ? (defaultSecond.trim() || "Character B") : undefined,
        workName: defaultFandom.trim() || undefined,
        mode,
        relationshipKind: defaultDynamic,
        tone: defaultTone,
      },
      [],
      true
    ).preview
  );
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const roll = (event?: React.FormEvent) => {
    event?.preventDefault();
    const generated = generateInstantPreview(
      {
        characterName: first.trim() || (mode === "relationship" ? "Character A" : "Your Character"),
        secondCharacter: mode === "relationship" ? second.trim() || "Character B" : undefined,
        workName: fandom.trim() || undefined,
        mode,
        relationshipKind: dynamic,
        tone,
      },
      lastTemplates
    );
    setPreview(generated.preview);
    measure("free_generate_success");
    setLastTemplates(generated.templates);
    setCopiedIndex(null);
  };

  const copyIdea = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  const aiParams = new URLSearchParams({
    mode,
    ...(first.trim() ? { character: first.trim() } : {}),
    ...(mode === "relationship" && second.trim() ? { secondCharacter: second.trim() } : {}),
    ...(fandom.trim() ? { fandom: fandom.trim() } : {}),
    ...(mode === "relationship" && dynamic !== "any" ? { relationshipKind: dynamic } : {}),
    ...(tone !== "any" ? { tone } : {}),
  });

  return (
    <section className="border-b border-slate-200 bg-slate-50/70 py-12 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Free templates · No login required
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {heading}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {subheading}
            </p>
          </div>
        </div>

        <form action="?" data-generator="true" onSubmit={roll} className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              {mode === "relationship" ? "First character" : mode === "oc" ? "OC name" : "Character name"}
            </span>
            <Input
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              maxLength={80}
              placeholder={mode === "relationship" ? "e.g. Gojo Satoru" : "e.g. Mara"}
              className="min-h-11 bg-white dark:bg-slate-900"
            />
          </label>

          {mode === "relationship" && (
            <label className="block text-sm font-medium">
              <span className="mb-1.5 block text-slate-700 dark:text-slate-300">Second character</span>
              <Input
                value={second}
                onChange={(e) => setSecond(e.target.value)}
                maxLength={80}
                placeholder="e.g. Geto Suguru"
                className="min-h-11 bg-white dark:bg-slate-900"
              />
            </label>
          )}

          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              {mode === "oc" ? "Setting (optional)" : "Fandom (optional)"}
            </span>
            <Input
              value={fandom}
              onChange={(e) => setFandom(e.target.value)}
              maxLength={80}
              placeholder={mode === "oc" ? "e.g. Fantasy harbor" : "e.g. Jujutsu Kaisen"}
              className="min-h-11 bg-white dark:bg-slate-900"
            />
          </label>

          {mode === "relationship" ? (
            <label className="block text-sm font-medium">
              <span className="mb-1.5 block text-slate-700 dark:text-slate-300">Dynamic</span>
              <select
                value={dynamic}
                onChange={(e) => setDynamic(e.target.value as RelationshipKind)}
                className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="any">Any dynamic</option>
                <option value="romance">Romance / ship</option>
                <option value="friendship">Friendship (platonic)</option>
                <option value="rivals">Rivals</option>
              </select>
            </label>
          ) : (
            <label className="block text-sm font-medium">
              <span className="mb-1.5 block text-slate-700 dark:text-slate-300">Tone</span>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as GenerationTone)}
                className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <Tones />
              </select>
            </label>
          )}

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4">
            <Button type="submit" variant="primary" className="h-auto min-h-11 max-w-full whitespace-normal text-center">
              <Shuffle className="h-4 w-4" />
              Roll 2 Free Instant Ideas
            </Button>
            <Button asChild variant="secondary" className="h-auto min-h-11 max-w-full whitespace-normal text-center">
              <Link href="/#generator" onClick={() => transferGeneratorDraft(aiParams)} rel="nofollow" prefetch={false}>
                <Sparkles className="h-4 w-4" />
                Generate 5 Custom AI Ideas · 1 credit
              </Link>
            </Button>
          </div>
        </form>

        <div className="mt-6 grid grid-cols-1 gap-5 [overflow-wrap:anywhere] lg:grid-cols-3">
          {preview.unlocked.map((idea, index) => (
            <article
              key={`${preview.id}-${index}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  Free #{index + 1} · {preview.source}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {idea}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => void copyIdea(idea, index)}
                >
                  {copiedIndex === index ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedIndex === index ? "Copied" : "Copy"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    downloadHeadcanonCardPng({
                      characterName: preview.characterName,
                      workName: preview.workName,
                      content: idea,
                      badge: mode === "relationship" ? "SHIP HEADCANON" : mode === "oc" ? "OC HEADCANON" : "HEADCANON",
                    })
                  }
                >
                  <Download className="h-3.5 w-3.5" />
                  Save PNG Card
                </Button>
              </div>
              <IdeaActions compact idea={{name:preview.input?.characterName||preview.characterName,second:preview.input?.secondCharacter,dynamic:preview.input?.relationshipKind,tone:preview.input?.tone,fandom:preview.workName,text:idea,mode}}/>
            </article>
          ))}

          <article className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50 p-5 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-900">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                <Lock className="h-3.5 w-3.5" />
                DeepSeek V4.1 Flash · 1 credit
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {preview.lockedHints.map((hint) => (
                  <li key={hint} className="rounded-md bg-white/70 px-3 py-1.5 text-xs dark:bg-slate-900/70">
                    {hint}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 pt-3">
              <Button asChild variant="primary" size="sm" className="h-auto min-h-10 w-full whitespace-normal py-2 text-center">
                <Link href="/#generator" onClick={() => transferGeneratorDraft(aiParams)} rel="nofollow" prefetch={false}>
                  Customize 5 AI ideas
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
