"use client";

import { Tones, StorySettings } from "@/components/StorySettings";
import { ArrowRight, ChevronDown, Dices, Heart, Loader2, Pencil, UserRound } from "lucide-react";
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
  review?: boolean;
  onBuy?: () => void;
  options: GenerationOptions;
  onOptionsChange: (value: GenerationOptions) => void;
  relationshipPage?: boolean;
  example?: React.ReactNode;
  pending?: boolean;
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
  mode,
  onModeChange,
  secondCharacter,
  onSecondCharacterChange,
  error,
  balance,
  needsCredits,
  paymentsEnabled,
  review,
  onBuy,
  options,
  onOptionsChange,
  relationshipPage = false,
  example,
  pending,
}: GeneratorFormProps) {
  const showPurchase = needsCredits && paymentsEnabled === true && !pending;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCharacterName = characterName.trim();
    const fandomName = workName.trim();

    if (onGenerate) {
      onGenerate(trimmedCharacterName, fandomName);
    }
  };

  const inputClass = "generator-input";
  return (
    <form
      action="?"
      id="generator"
      className="generator-grid"
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        // Enter in a name field must not spend a credit.
        if (
          event.key === "Enter" &&
          event.target instanceof HTMLInputElement &&
          !event.nativeEvent.isComposing
        ) {
          event.preventDefault();
          if (!isLoading) onInstantPreview?.();
        }
      }}
    >
      <div className="generator-fields">
        {relationshipPage ? (
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-semibold">Relationship type</legend>
            <div className="grid grid-cols-3 rounded-md border border-slate-300 dark:border-slate-700">
              {relationshipPresets.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={options.relationshipKind === value}
                  onClick={() => onOptionsChange({ ...options, relationshipKind: value })}
                  className={`min-h-11 min-w-0 break-words border-r border-slate-300 px-1 py-2 text-sm last:border-r-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 dark:border-slate-700 ${options.relationshipKind === value ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300" : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        ) : (
          <div role="group" aria-label="Headcanon type" className="type-tabs">
            {(
              [
                ["character", "Character"],
                ["relationship", "Relationship"],
                ["oc", "OC"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => onModeChange(value)}
                className={`min-h-11 border-b-2 px-2 py-2 text-sm ${mode === value ? "border-indigo-600 font-semibold text-indigo-600 dark:text-indigo-400" : "border-transparent text-slate-600 dark:text-slate-400"}`}
              >
                {value === "character" ? <UserRound /> : value === "relationship" ? <Heart /> : <Pencil />}
                {label}
              </button>
            ))}
          </div>
        )}
        <div className={mode === "relationship" ? "names-grid" : ""}>
          <label className="min-w-0 flex-1">
            <span className="mb-2 block text-sm font-medium">
              {mode === "relationship"
                ? "First character"
                : mode === "oc"
                  ? "Your character"
                  : "Character name"}
            </span>
            <Input
              type="text"
              required
              maxLength={80}
              placeholder={mode === "relationship" ? "Mira" : mode === "oc" ? "Iris" : "Gojo Satoru"}
              value={characterName}
              onChange={(event) => onCharacterNameChange(event.target.value)}
              className={inputClass}
            />
          </label>
          {mode === "relationship" && (
            <label className="min-w-0 flex-1">
              <span className="mb-2 block text-sm font-medium">Second character</span>
              <Input
                value={secondCharacter}
                onChange={(event) => onSecondCharacterChange(event.target.value)}
                required
                maxLength={80}
                placeholder="Rowan"
                className={inputClass}
              />
            </label>
          )}
        </div>
        <label>
          <span className="mb-2 block text-sm font-medium">
            {mode === "oc" ? "Setting (optional)" : "Fandom (optional)"}
          </span>
          <Input
            type="text"
            maxLength={80}
            placeholder={mode === "character" ? "Jujutsu Kaisen" : "Optional"}
            value={workName}
            onChange={(event) => onWorkNameChange(event.target.value)}
            className={inputClass}
          />
        </label>
        <details open={options.context || options.scenario ? true : undefined} className="story-options">
          <summary className="min-h-11 cursor-pointer py-3 font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-600 dark:text-slate-200">
            <ChevronDown size={19} />
            More options
            {options.tone !== "any" ||
            options.scenario ||
            (!relationshipPage && mode === "relationship" && options.relationshipKind !== "any")
              ? " (selected)"
              : ""}
          </summary>
          <div className="grid gap-4 pb-3 sm:grid-cols-2">
            {mode === "relationship" && !relationshipPage && (
              <label className="min-w-0">
                <span className="mb-2 block font-medium">Relationship type</span>
                <select
                  value={options.relationshipKind}
                  onChange={(event) =>
                    onOptionsChange({
                      ...options,
                      relationshipKind: event.target.value as GenerationOptions["relationshipKind"],
                    })
                  }
                  className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 dark:border-slate-600 dark:bg-slate-900"
                >
                  <option value="any">Any dynamic</option>
                  <option value="friendship">Friendship (no romance)</option>
                  <option value="romance">Romance / ship</option>
                  <option value="rivals">Rivals</option>
                </select>
              </label>
            )}
            {relationshipPage && options.relationshipKind !== "any" && (
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 self-end justify-self-start"
                onClick={() => onOptionsChange({ ...options, relationshipKind: "any" })}
              >
                Clear relationship preset
              </Button>
            )}
            <label className="min-w-0">
              <span className="mb-2 block font-medium">Tone</span>
              <select
                value={options.tone}
                onChange={(event) =>
                  onOptionsChange({ ...options, tone: event.target.value as GenerationOptions["tone"] })
                }
                className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 dark:border-slate-600 dark:bg-slate-900"
              >
                <Tones
                  platonic={
                    mode === "relationship" && ["friendship", "rivals"].includes(options.relationshipKind)
                  }
                />
              </select>
            </label>
            <label className="min-w-0 sm:col-span-2">
              <span className="mb-2 block font-medium">Scene (optional)</span>
              <Input
                value={options.scenario}
                onChange={(event) => onOptionsChange({ ...options, scenario: event.target.value })}
                maxLength={240}
                placeholder="Waiting for the rain to stop after training"
                className="min-h-11 rounded-md bg-white dark:bg-slate-900"
              />
            </label>
            <StorySettings value={options} change={(v) => onOptionsChange({ ...options, ...v })} />
            <Link
              href="/guides/headcanon-generator-prompts"
              prefetch={false}
              className="inline-flex min-h-11 items-center text-indigo-600 underline underline-offset-4 dark:text-indigo-400 sm:col-span-2"
            >
              Browse 10 input examples
            </Link>
          </div>
        </details>

        {onInstantPreview && (
          <div className="free-controls">
            <button type="button" className="design-button" disabled={isLoading} onClick={onInstantPreview}>
              <Dices size={24} /> Try 2 free ideas
            </button>
            <div className="action-note">No sign-in needed · No credits used</div>
          </div>
        )}
      </div>
      <div className="generator-preview">
        {example}
        <div className="custom-controls">
          {(error || paymentsEnabled === false) && (
            <div className="generator-notices">
              {error && <p role="alert">{error}</p>}
              {paymentsEnabled === false && (
                <p role="status">
                  Credit purchases are temporarily paused. Existing credits can still be used.
                </p>
              )}
            </div>
          )}
          {showPurchase ? (
            <button
              type="button"
              className="design-button"
              aria-describedby="credit-terms"
              disabled={isLoading}
              onClick={onBuy}
            >
              Buy 100 credits · $9.90
            </button>
          ) : (
            <button
              type="submit"
              className="design-button"
              disabled={isLoading || review || (needsCredits && !pending)}
              aria-describedby="credit-terms"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" /> Checking request…
                </>
              ) : pending ? (
                "Check previous request · No extra charge"
              ) : relationshipPage ? (
                "Generate 5 ideas · 1 credit"
              ) : (
                "Generate 5 custom ideas · 1 credit"
              )}
            </button>
          )}
          <div id="credit-terms" className="action-note">
            <span className="sr-only">
              DeepSeek V4.1 Flash. 1 credit for 5 ideas in English. 100 credits for $9.90, no subscription.
            </span>
            {balance !== undefined ? (
              <span>
                Balance: {balance} {balance === 1 ? "credit" : "credits"}
              </span>
            ) : (
              <span>Sign in to generate</span>
            )}
            {" · "}
            {pending ? (
              <span>No extra charge for checking</span>
            ) : balance !== undefined && balance > 0 ? (
              <Link href="/pricing">{balance - 1} after successful generation</Link>
            ) : (
              <Link href="/pricing">
                {balance === undefined
                  ? "$9.90 for 100 credits"
                  : "1 credit = 5 custom ideas · One-time purchase"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

export function HeroSection(props: GeneratorFormProps) {
  return (
    <section className="home-studio">
      <div className="studio-heading">
        <h1>Headcanon Generator</h1>
        <p>Start with two free ideas or add your own story rules.</p>
      </div>
      <GeneratorForm {...props} />
      <div className="studio-links">
        <Link href="/fandoms">
          Browse 28 fandoms <ArrowRight size={19} />
        </Link>
        <Link href="/my-headcanons">
          Open My Headcanons <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  );
}
