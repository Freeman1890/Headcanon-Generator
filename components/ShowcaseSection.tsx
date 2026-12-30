"use client";

import { IdeaActions } from "./IdeaActions";
import { Check, Copy, Download, Lock, Share2, Shuffle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { downloadHeadcanonCardPng, type InstantPreviewResult } from "@/lib/instant-headcanon";

const NEXT_TOOLS = {
  character: [
    ["/relationship-headcanon-generator", "Explore a relationship"],
    ["/multiple-character-headcanon-generator", "Add a group"],
    ["/oc-headcanon-generator", "Create an OC"],
  ],
  relationship: [
    ["/ship-dynamics-generator", "Explore ship dynamics"],
    ["/fluff-headcanon-generator", "Try fluff"],
    ["/angst-headcanon-generator", "Add angst"],
  ],
  oc: [
    ["/oc-backstory-generator", "Build a backstory"],
    ["/oc-questions-generator", "Interview your OC"],
    ["/headcanon-template", "Start a worksheet"],
  ],
} as const;

const POPULAR_TAGS = [
  "Genshin Impact",
  "Honkai: Star Rail",
  "Jujutsu Kaisen",
  "Demon Slayer",
  "Attack on Titan",
  "Spy x Family",
  "Chainsaw Man",
  "Frieren",
  "Fate",
  "Sword Art Online",
];

interface HeadcanonResult {
  input?: InstantPreviewResult["input"];
  id: string;
  characterName: string;
  workName?: string;
  content: string;
  headcanons?: string[];
  shareUrl?: string;
}

interface ShowcaseSectionProps {
  recommendTools?: boolean;
  result?: HeadcanonResult | null;
  instantPreview?: InstantPreviewResult | null;
  staticExamples?: HeadcanonResult[];
  onFandomSelect?: (tag: string) => void;
  onRollAgain?: () => void;
  onUnlockAi?: () => void;
}

export function ShowcaseSection({
  recommendTools = false,
  result,
  instantPreview,
  staticExamples = [],
  onFandomSelect,
  onRollAgain,
  onUnlockAi,
}: ShowcaseSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const resultMode = (result ?? instantPreview)?.input?.mode ?? "character";

  const displayResults = result
    ? (result.headcanons || [result.content]).map((content, index) => ({ ...result, id: `${result.id}-${index}`, content, shareUrl: `/share/${encodeURIComponent(result.characterName)}#${new URLSearchParams({ headcanon: content, ...(result.workName ? { work: result.workName } : {}) })}` }))
    : instantPreview
      ? instantPreview.unlocked.map((content, index) => ({
          id: `${instantPreview.id}-${index}`,
          characterName: instantPreview.characterName,
          workName: instantPreview.workName,
          content,
          shareUrl: `/share/${encodeURIComponent(instantPreview.characterName)}#${new URLSearchParams({ headcanon: content, ...(instantPreview.workName ? { work: instantPreview.workName } : {}) })}`,
        }))
      : staticExamples;

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard access can fail in some browser contexts.
    }
  };

  const handleShareUrl = async (id: string, shareUrl: string) => {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${shareUrl}`
        : shareUrl;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Headcanon Generator",
          url: fullUrl,
          text: "Check out my headcanon!",
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await handleCopyText(id, fullUrl);
  };

  return (
    <section id="showcase" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {result ? "Your custom results" : instantPreview ? "Your free ideas" : "Character Headcanon Examples"}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {result ? "5 English ideas · 1 credit used · DeepSeek V4.1 Flash" : instantPreview ? "Two free templates · No credits used" : "Prewritten headcanons to explore"}
          </p>
        </div>

        <div className="showcase-results">
          {displayResults.length > 0 ? (
            <>
              {displayResults.map((item) => (
                <ShowcaseCard
                  key={item.id}
                  item={item}
                  preview={result?undefined:instantPreview}
                  isFeatured={!!result || !!instantPreview}
                  isInstant={!!instantPreview && !result}
                  onCopyText={handleCopyText}
                  onShareUrl={handleShareUrl}
                  copied={copiedId === item.id}
                />
              ))}
              {instantPreview && !result && (
                <Card className="flex flex-col justify-between border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/90 via-white to-slate-50 shadow-md dark:border-indigo-900/70 dark:from-indigo-950/50 dark:via-slate-950 dark:to-slate-900">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                      <Lock className="h-3.5 w-3.5" />
                      DeepSeek V4.1 Flash · 1 credit
                    </div>
                    <CardTitle className="mt-1 text-lg">
                      Build on your idea
                    </CardTitle>
                    <CardDescription>
                      Free instant rolls use writing templates. AI mode writes 5 tailored headcanons using your exact character, fandom, and scene.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                      {instantPreview.lockedHints.map((hint) => (
                        <li key={hint} className="rounded-lg border border-indigo-100 bg-white/80 px-3 py-2 dark:border-indigo-900/50 dark:bg-slate-900/80">
                          {hint}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2">
                    {onUnlockAi && (
                      <Button variant="primary" size="sm" className="h-auto min-h-10 w-full whitespace-normal py-2" onClick={onUnlockAi}>
                        <Sparkles className="h-4 w-4" />
                        Edit your AI request · 1 credit
                      </Button>
                    )}
                    {onRollAgain && (
                      <Button variant="secondary" size="sm" className="w-full" onClick={onRollAgain}>
                        <Shuffle className="h-4 w-4" />
                        Roll 2 More Free Ideas
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              )}
            </>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-slate-200 py-16 text-center dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400">
                Enter a character name and click Generate to see results
              </p>
            </div>
          )}
        </div>

        {recommendTools && (result || instantPreview) && (
          <nav aria-label="Try next" className="mt-6 flex flex-wrap items-center justify-center gap-x-5 text-sm">
            <strong className="w-full text-center sm:w-auto">Try next</strong>
            {NEXT_TOOLS[resultMode].map(([href, label]) => (
              <Link key={href} href={href} prefetch={false} className="inline-flex min-h-11 items-center font-medium text-indigo-600 underline underline-offset-4 dark:text-indigo-400">
                {label}
              </Link>
            ))}
          </nav>
        )}
        {result && <div className="studio-links"><a href="#generator">Edit your inputs · New batch costs 1 credit</a></div>}
        <div className="mt-16">
          <h3 className="mb-4 text-center text-sm font-medium text-slate-600 dark:text-slate-400">
            Popular fandoms you might like
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  onFandomSelect?.(tag);
                  document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-600 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({
  item,
  isFeatured,
  isInstant,preview,
  onCopyText,
  onShareUrl,
  copied,
}: {
  item: HeadcanonResult;
  isFeatured: boolean;
  isInstant?: boolean; preview?: InstantPreviewResult|null;
  onCopyText: (id: string, text: string) => void;
  onShareUrl: (id: string, url: string) => void;
  copied: boolean;
}) {
  const input=preview?.input??item.input;
  const staticExampleUrl = item.shareUrl?.startsWith("/fandom/")
    ? item.shareUrl
    : undefined;
  const titleContent = (
    <>
      {item.characterName}
      {item.workName && (
        <>
          &nbsp;
          <span className="ml-2 text-sm font-normal text-slate-500">
            in {item.workName}
          </span>
        </>
      )}
    </>
  );

  return (
    <Card
      className={
        isFeatured
          ? "flex flex-col border-2 border-indigo-200 shadow-lg dark:border-indigo-800"
          : "flex flex-col"
      }
    >
      <CardHeader>
        <CardTitle>
          {staticExampleUrl ? (
            <Link href={staticExampleUrl} prefetch={false} className="hover:underline">
              {titleContent}
            </Link>
          ) : (
            titleContent
          )}
        </CardTitle>
        {isFeatured && (
          <CardDescription>
            {isInstant ? "Free · " + preview?.source : "AI-generated headcanon"}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {item.content}
        </p>
      </CardContent>
      <CardFooter className="mt-auto flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          className={!isFeatured ? "sample-action" : undefined}
          aria-label={copied ? "Copied" : "Copy text"}
          title={copied ? "Copied" : "Copy text"}
          onClick={() => onCopyText(item.id, item.content)}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {isFeatured && (copied ? "Copied" : "Copy text")}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className={!isFeatured ? "sample-action" : undefined}
          aria-label="Save PNG Card"
          title="Save PNG Card"
          onClick={() =>
            downloadHeadcanonCardPng({
              characterName: item.characterName,
              workName: item.workName,
              content: item.content,
            })
          }
        >
          <Download className="h-4 w-4" />
          {isFeatured && "Save PNG Card"}
        </Button>
        {item.shareUrl && (
          <Button
            variant="secondary"
            size="sm"
            className={!isFeatured ? "sample-action" : undefined}
            aria-label="Share"
            title="Share"
            onClick={() => onShareUrl(item.id, item.shareUrl!)}
          >
            <Share2 className="h-4 w-4" />
            {isFeatured && "Share"}
          </Button>
        )}
        <IdeaActions compact sample={!isFeatured} idea={{name:input?.characterName||item.characterName,fandom:item.workName,second:input?.secondCharacter,mode:input?.mode,dynamic:input?.relationshipKind,tone:input?.tone,canon:input?.canon,context:input?.context,text:item.content}}/>
      </CardFooter>
    </Card>
  );
}
