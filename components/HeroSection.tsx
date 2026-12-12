"use client";

import { Loader2, Shuffle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GenerationMode } from "@/lib/commerce";
import type { GenerationOptions } from "@/commerce/src/config/generation-options";

interface GeneratorFormProps {
  onGenerate?: (characterName: string, workName: string) => void;
  onInstantPreview?: () => void;
  isLoading?: boolean;
  characterName: string;
  onCharacterNameChange: (value: string) => void;
  workName: string;
  onWorkNameChange: (value: string) => void;
  mode: GenerationMode;
  onModeChange: (value: GenerationMode) => void;
  secondCharacter: string;
  onSecondCharacterChange: (value: string) => void;
  error?: string;
  balance?: number;
  needsCredits?: boolean;
  paymentsEnabled?: boolean;
  onBuy?: () => void;
  options: GenerationOptions;
  onOptionsChange: (value: GenerationOptions) => void;
  relationshipPage?: boolean;
}

const relationshipPresets = [
  ["friendship", "Friendship"],
  ["romance", "Ship / Romance"],
  ["rivals", "Rivals"],
] as const;

export function GeneratorForm({
  onGenerate,
  onInstantPreview,
  isLoading = false,
  characterName,
  onCharacterNameChange,
  workName,
  onWorkNameChange,
  mode, onModeChange, secondCharacter, onSecondCharacterChange, error, balance, needsCredits, paymentsEnabled, onBuy,
  options, onOptionsChange, relationshipPage = false,
}: GeneratorFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCharacterName = characterName.trim();
    const fandomName = workName.trim();

    if (onGenerate) {
      onGenerate(trimmedCharacterName, fandomName);
    }

  };

  const inputClass = relationshipPage
    ? "h-11 min-w-0 rounded-md border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-900"
    : "h-14 rounded-xl border-2 border-slate-200 bg-white/80 px-5 text-base backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80 sm:flex-1";
  return (
          <form
            action="?"
            id="generator"
            onSubmit={handleSubmit}
            className={`flex w-full min-w-0 scroll-mt-24 flex-col gap-4 ${relationshipPage ? "" : "sm:gap-6"}`}
          >
            {relationshipPage ? (
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold">Relationship type</legend>
                <div className="grid grid-cols-3 rounded-md border border-slate-300 dark:border-slate-700">
                  {relationshipPresets.map(([value, label]) => (
                    <button key={value} type="button" aria-pressed={options.relationshipKind === value}
                      onClick={() => onOptionsChange({ ...options, relationshipKind: value })}
                      className={`min-h-11 min-w-0 break-words border-r border-slate-300 px-1 py-2 text-sm last:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 dark:border-slate-700 ${options.relationshipKind === value ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300" : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : <div role="group" aria-label="Headcanon type" className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-700">
              {([['character', 'Character'], ['relationship', 'Relationship'], ['oc', 'Original character']] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => onModeChange(value)} className={`min-h-11 border-b-2 px-2 py-2 text-sm ${mode === value ? 'border-indigo-600 font-semibold text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-600 dark:text-slate-400'}`}>{label}</button>)}
            </div>}
            <div className={relationshipPage ? "grid grid-cols-2 gap-3" : "flex flex-col gap-4 sm:flex-row"}>
              <label className="min-w-0 flex-1"><span className="mb-2 block text-sm font-medium">{mode === 'relationship' ? 'First character' : mode === 'oc' ? 'Your character' : 'Character name'}</span>
              <Input
                type="text"
                required
                maxLength={80}
                placeholder={relationshipPage ? "e.g. Mira" : "Character name"}
                value={characterName}
                onChange={(event) => onCharacterNameChange(event.target.value)}
                className={inputClass}
              />
              </label>
              {mode === 'relationship' && <label className="min-w-0 flex-1"><span className="mb-2 block text-sm font-medium">Second character</span><Input value={secondCharacter} onChange={event => onSecondCharacterChange(event.target.value)} required maxLength={80} placeholder={relationshipPage ? "e.g. Rowan" : "Second character"} className={inputClass} /></label>}
              </div>
              <label><span className="mb-2 block text-sm font-medium">{mode === 'oc' ? 'Setting (optional)' : 'Fandom (optional)'}</span>
              <Input
                type="text"
                maxLength={80}
                placeholder="Fandom (optional)"
                value={workName}
                onChange={(event) => onWorkNameChange(event.target.value)}
                className={inputClass}
              />
              </label>
            <details className={`border-slate-200 text-sm dark:border-slate-700 ${relationshipPage ? "border-b" : "border-y py-2"}`}>
              <summary className="min-h-11 cursor-pointer py-3 font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-600 dark:text-slate-200">More options{options.tone !== 'any' || options.scenario || (!relationshipPage && mode === 'relationship' && options.relationshipKind !== 'any') ? ' (selected)' : relationshipPage ? '' : ' (optional)'}</summary>
              <div className="grid gap-4 pb-3 sm:grid-cols-2">
                {mode === 'relationship' && !relationshipPage && <label className="min-w-0"><span className="mb-2 block font-medium">Relationship type</span><select value={options.relationshipKind} onChange={event => onOptionsChange({ ...options, relationshipKind: event.target.value as GenerationOptions['relationshipKind'] })} className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 dark:border-slate-600 dark:bg-slate-900"><option value="any">Any dynamic</option><option value="friendship">Friendship (no romance)</option><option value="romance">Romance / ship</option><option value="rivals">Rivals</option></select></label>}
                {relationshipPage && options.relationshipKind !== "any" && <Button type="button" variant="secondary" className="min-h-11 self-end justify-self-start" onClick={() => onOptionsChange({ ...options, relationshipKind: "any" })}>Clear relationship preset</Button>}
                <label className="min-w-0"><span className="mb-2 block font-medium">Tone</span><select value={options.tone} onChange={event => onOptionsChange({ ...options, tone: event.target.value as GenerationOptions['tone'] })} className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 dark:border-slate-600 dark:bg-slate-900"><option value="any">Any tone</option><option value="fluff">Fluff / warm everyday moments</option></select></label>
                <label className="min-w-0 sm:col-span-2"><span className="mb-2 block font-medium">Scene (optional)</span><Input value={options.scenario} onChange={event => onOptionsChange({ ...options, scenario: event.target.value })} maxLength={240} placeholder="Waiting for the rain to stop after training" className="min-h-11 rounded-md bg-white dark:bg-slate-900" /></label>
                <Link href="/guides/headcanon-generator-prompts" prefetch={false} className="inline-flex min-h-11 items-center text-indigo-600 underline underline-offset-4 dark:text-indigo-400 sm:col-span-2">Browse 10 input examples</Link>
              </div>
            </details>
            <p className="text-sm text-slate-600 dark:text-slate-400">DeepSeek V4.1 Flash · 1 credit for 5 ideas in English. 100 credits for $9.90, no subscription.{balance !== undefined ? ` Balance: ${balance}.` : ''}</p>
            {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
            {paymentsEnabled === false && <p role="status" className="text-sm text-slate-600 dark:text-slate-400">Credit purchases are temporarily paused. Existing credits can still be used.</p>}
            {needsCredits && paymentsEnabled === true && <Button type="button" variant="secondary" className="min-h-11" onClick={onBuy}>Buy 100 credits · $9.90</Button>}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                type="submit"
                size="lg"
                variant="primary"
                disabled={isLoading}
                className="min-h-14 w-full whitespace-normal rounded-xl px-3 text-base sm:w-auto sm:px-10"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate 5 ideas · 1 credit"
                )}
              </Button>
              {onInstantPreview && (
                <Button
                  type="button"
                  size="lg"
                  variant="secondary"
                  disabled={isLoading}
                  onClick={onInstantPreview}
                  className="h-auto min-h-14 w-full whitespace-normal rounded-xl px-3 py-2 text-center text-base sm:w-auto sm:px-7"
                >
                  <Shuffle className="h-4 w-4" />
                  Try 2 Free Instant Ideas (No Login)
                </Button>
              )}
            </div>
          </form>
  );
}

export function HeroSection(props: GeneratorFormProps) {
  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      <div
        className="absolute inset-0 opacity-[0.4] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,.08) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-20">
        <div className="flex w-full max-w-2xl flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="bg-gradient-to-r from-slate-900 via-indigo-800 to-slate-900 bg-clip-text text-4xl font-bold tracking-tight text-transparent dark:from-slate-100 dark:via-indigo-200 dark:to-slate-100 sm:text-5xl md:text-6xl">
              Headcanon Generator
            </h1>
            <p className="max-w-lg text-base text-slate-600 dark:text-slate-400">
              Give us a character. Get five small details worth writing a scene around.
            </p>
          </div>
          <GeneratorForm {...props} />
        </div>
      </div>
    </section>
  );
}
