"use client";
import { useLanguageDraft } from "./useLanguageDraft";
import { IdeaActions } from "./IdeaActions";
import { measure } from "@/lib/measurement";
import { transferGeneratorDraft } from "@/lib/generator-draft";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, Shuffle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadHeadcanonCardPng } from "@/lib/instant-headcanon";
import type { SpecialtyGeneratorConfig, SpecialtyPromptItem } from "@/lib/specialty-generators";

function pickPrompts(
  pool: readonly SpecialtyPromptItem[],
  count: number,
  previousIds: readonly string[]
): SpecialtyPromptItem[] {
  const fresh = pool.filter((item) => !previousIds.includes(item.id));
  const source = [...(fresh.length >= count ? fresh : pool)];
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  return source.slice(0, count);
}

function renderPrompt(template: string, first: string, second: string, fandom: string) {
  const filled = template.replaceAll("{1}", first).replaceAll("{2}", second);
  return fandom ? `${filled} (${fandom})` : filled;
}

export function SpecialtyGeneratorTool({ config }: { config: SpecialtyGeneratorConfig }) {
  const { first,setFirst,second,setSecond,fandom,setFandom } = useLanguageDraft({mode:config.castMode === 2 ? "relationship" : "character"});
  const [category, setCategory] = useState<string>("all");
  const [items, setItems] = useState<SpecialtyPromptItem[]>(() => config.prompts.slice(0, 3));
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const firstDisplay = first.trim() || (config.castMode === 2 ? "Character A" : "Your Character");
  const secondDisplay = second.trim() || "Character B";
  const fandomDisplay = fandom.trim();
  const cardTitle = config.castMode === 2 ? `${firstDisplay} & ${secondDisplay}` : firstDisplay;

  const roll = (nextCategory = category) => {
    const filtered =
      nextCategory === "all"
        ? config.prompts
        : config.prompts.filter((item) => item.category === nextCategory);
    setItems(pickPrompts(filtered, 3, items.map((item) => item.id)));
    measure("free_generate_success");
    setCopiedId(null);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  const aiParams = new URLSearchParams({
    mode: config.aiMode,
    ...(first.trim() ? { character: first.trim() } : {}),
    ...(config.castMode === 2 && second.trim() ? { secondCharacter: second.trim() } : {}),
    ...(fandomDisplay ? { fandom: fandomDisplay } : {}),
    ...(config.aiMode === "relationship" && config.aiRelationshipKind
      ? { relationshipKind: config.aiRelationshipKind }
      : {}),
    ...(config.aiTone ? { tone: config.aiTone } : {}),
  });

  return (
    <div id="writing-tool" className="space-y-6">
      <form
        action="?"
        onSubmit={(event) => {
          event.preventDefault();
          roll();
        }}
        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              {config.castMode === 2 ? "First character" : "Character or OC name"}
            </span>
            <Input
              value={first}
              onChange={(event) => setFirst(event.target.value)}
              maxLength={80}
              placeholder={config.castMode === 2 ? "e.g. Gojo Satoru" : "e.g. Astarion"}
              className="min-h-11 bg-white dark:bg-slate-950"
            />
          </label>

          {config.castMode === 2 && (
            <label className="block text-sm font-medium">
              <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
                Second character
              </span>
              <Input
                value={second}
                onChange={(event) => setSecond(event.target.value)}
                maxLength={80}
                placeholder="e.g. Geto Suguru"
                className="min-h-11 bg-white dark:bg-slate-950"
              />
            </label>
          )}

          <label className="block text-sm font-medium">
            <span className="mb-1.5 block text-slate-700 dark:text-slate-300">
              Fandom or setting (optional)
            </span>
            <Input
              value={fandom}
              onChange={(event) => setFandom(event.target.value)}
              maxLength={80}
              placeholder="e.g. Jujutsu Kaisen or Fantasy"
              className="min-h-11 bg-white dark:bg-slate-950"
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Prompt category">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              roll("all");
            }}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === "all"
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
            }`}
          >
            All styles
          </button>
          {config.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                roll(cat.id);
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === cat.id
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button type="submit" variant="primary" className="min-h-11">
            <Shuffle className="h-4 w-4" />
            Roll 3 Free Ideas
          </Button>
          <Button asChild variant="secondary" className="min-h-11">
            <Link href="/#generator" onClick={() => transferGeneratorDraft(aiParams)} rel="nofollow" prefetch={false}>
              <Sparkles className="h-4 w-4" />
              Generate 5 Custom AI Ideas · 1 credit
            </Link>
          </Button>
        </div>
      </form>

      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => {
          const text = renderPrompt(item.template, firstDisplay, secondDisplay, fandomDisplay);
          return (
            <article
              key={`${item.id}-${index}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  {item.label ? item.label : `Idea #${index + 1}`}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {text}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleCopy(item.id, text)}
                >
                  {copiedId === item.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === item.id ? "Copied" : "Copy"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    downloadHeadcanonCardPng({
                      characterName: cardTitle,
                      workName: fandomDisplay || undefined,
                      content: text,
                      badge: config.badge,
                    })
                  }
                >
                  <Download className="h-3.5 w-3.5" />
                  Save PNG Card
                </Button>
              </div>
              <IdeaActions compact idea={{name:firstDisplay,second:config.castMode===2?secondDisplay:undefined,fandom:fandomDisplay,text}}/>
            </article>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm dark:border-indigo-900/60 dark:bg-indigo-950/30">
        <p className="text-slate-700 dark:text-slate-300">
          Want five canon-specific AI headcanons written around your exact fandom lore and custom scene?
        </p>
        <Link
          href="/#generator" onClick={() => transferGeneratorDraft(aiParams)}
          rel="nofollow"
          prefetch={false}
          className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
        >
          Open AI Generator
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
