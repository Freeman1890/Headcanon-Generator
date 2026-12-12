"use client";
import { measure } from "@/lib/measurement";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FeatureSection } from "@/components/FeatureSection";
import { GeneratorForm, HeroSection } from "@/components/HeroSection";
import { Navigation } from "@/components/Navigation";
import { SeoSection } from "@/components/SeoSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { STATIC_HEADCANON_EXAMPLES } from "@/lib/static-examples";
import { useAccount } from "@/components/AccountProvider";
import { CommerceError, commerceRequest, type HeadcanonResult, type GenerationMode } from "@/lib/commerce";
import { DEFAULT_GENERATION_OPTIONS, type GenerationOptions } from "@/commerce/src/config/generation-options";
import { readGeneratorDraft } from "@/lib/generator-draft";
import { generateInstantPreview, type InstantPreviewResult } from "@/lib/instant-headcanon";

const relationshipExamples = {
  any: { label: "Pair example", text: "Mira saves Rowan a seat every morning. When she gets there late, she finds him saving one for her." },
  friendship: { label: "Friendship example", text: "Rowan fixes the bell on Mira's bike and leaves it on her porch before she gets home." },
  romance: { label: "Ship / Romance example", text: "Rowan brings two coffees to the station instead of saying goodbye." },
  rivals: { label: "Rivals example", text: "Mira lends Rowan a spare key to the workshop, then asks him what he was building in there." },
} satisfies Record<GenerationOptions["relationshipKind"], { label: string; text: string }>;

export function GeneratePage({ relationshipPage = false }: { relationshipPage?: boolean }) {
  const defaultMode = relationshipPage ? "relationship" : undefined;
  const draftKey = relationshipPage ? "headcanon-relationship-draft" : "headcanon-input-draft";
  const pendingKey = relationshipPage ? "headcanon-relationship-pending-request" : "headcanon-pending-request";
  const [result, setResult] = useState<HeadcanonResult | null>(null);
  const [instantPreview, setInstantPreview] = useState<InstantPreviewResult | null>(null);
  const [lastInstantTemplates, setLastInstantTemplates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [workName, setWorkName] = useState("");
  const [characterName, setCharacterName] = useState("");
  const [secondCharacter, setSecondCharacter] = useState("");
  const [mode, setMode] = useState<GenerationMode>(defaultMode ?? "character");
  const [options, setOptions] = useState<GenerationOptions>(DEFAULT_GENERATION_OPTIONS);
  const [error, setError] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const submitting = useRef(false);
  const { account, refresh, openLogin, buy } = useAccount();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      let saved: unknown = null;
      try {
        saved = JSON.parse(window.sessionStorage.getItem(draftKey) || 'null');
      } catch { window.sessionStorage.removeItem(draftKey); }
      const draft = readGeneratorDraft(window.location.search, saved, defaultMode);
      setCharacterName(draft.characterName); setWorkName(draft.workName);
      setSecondCharacter(draft.secondCharacter); setMode(draft.mode);
      setOptions({ relationshipKind: draft.relationshipKind, tone: draft.tone, scenario: draft.scenario });
      setDraftReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [defaultMode, draftKey]);

  useEffect(() => {
    if (draftReady) window.sessionStorage.setItem(draftKey, JSON.stringify({ characterName, workName, secondCharacter, mode, ...options }));
  }, [draftReady, characterName, workName, secondCharacter, mode, options, draftKey]);

  const saveDraft = () => {
    window.sessionStorage.setItem(draftKey, JSON.stringify({ characterName, workName, secondCharacter, mode, ...options }));
  };

  const waitForResult = useCallback(async (key: string): Promise<HeadcanonResult> => {
    for (let attempt = 0; attempt < 40; attempt++) {
      let data: HeadcanonResult;
      try { data = await commerceRequest<HeadcanonResult>(`/api/generations/${key}`); }
      catch (cause) { if (cause instanceof CommerceError && cause.status === 404) window.sessionStorage.removeItem(pendingKey); throw cause; }
      if (data.status === "succeeded") return data;
      if (data.status === "failed") { window.sessionStorage.removeItem(pendingKey); throw new Error(data.error || "Generation failed. No credit was charged."); }
      await new Promise(resolve => window.setTimeout(resolve, 2500));
    }
    throw new Error("Your request is still being checked. Refresh this page to check the same request, without another charge.");
  }, [pendingKey]);

  useEffect(() => {
    const key = window.sessionStorage.getItem(pendingKey);
    if (!key) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (submitting.current) return;
      submitting.current = true;
      setIsLoading(true);
      void waitForResult(key).then(data => { if (!cancelled) { setResult(data); window.sessionStorage.removeItem(pendingKey); } })
        .catch(cause => { if (!cancelled) setError(cause instanceof Error ? cause.message : 'Could not check your previous request.'); })
        .finally(() => { if (!cancelled) { submitting.current = false; setIsLoading(false); void refresh().catch(() => {}); } });
    }, 0);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [pendingKey, refresh, waitForResult]);

  useEffect(() => {
    if (result || instantPreview) document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [result, instantPreview]);

  const lastMeasuredResult = useRef<string | null>(null);
  useEffect(() => {
    if (result?.id && result.id !== lastMeasuredResult.current && result.headcanons?.length === 5) {
      lastMeasuredResult.current = result.id;
      measure("ai_generate_success");
    }
  }, [result]);

  const handleInstantPreview = () => {
    setError("");
    saveDraft();
    const { preview, templates } = generateInstantPreview(
      {
        characterName: characterName.trim() || (mode === "relationship" ? "Character A" : "Your Character"),
        secondCharacter: mode === "relationship" ? secondCharacter.trim() || "Character B" : undefined,
        workName: workName.trim() || undefined,
        mode,
        relationshipKind: mode === "relationship" ? options.relationshipKind : "any",
        tone: options.tone,
        scenario: options.scenario,
      },
      lastInstantTemplates
    );
    setResult(null);
    setInstantPreview(preview);
    measure("free_generate_success");
    setLastInstantTemplates(templates);
  };

  const handleGenerate = async (characterName: string, workName: string) => {
    if (submitting.current || !characterName.trim()) return;
    if (mode === "relationship" && !secondCharacter.trim()) {
      setError("Enter both character names.");
      return;
    }

    submitting.current = true;
    setIsLoading(true);
    setError("");

    try {
      saveDraft();
      let key = window.sessionStorage.getItem(pendingKey);
      const current = await refresh();
      if (!current.user) { openLogin(); return; }
      if (!key && current.balance < 1) { setError(current.capabilities.payments ? 'Buy credits to generate your five ideas.' : 'You need 1 credit to generate. Credit purchases are temporarily paused.'); return; }
      if (key) {
        const data = await waitForResult(key); setResult(data); window.sessionStorage.removeItem(pendingKey); return;
      }
      key = crypto.randomUUID();
      window.sessionStorage.setItem(pendingKey, key);
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-csrf-token": current.csrfToken || "", "idempotency-key": key },
        body: JSON.stringify({
          characterName: characterName.trim(),
          workName: workName.trim() || undefined,
          mode, secondCharacter, ...options, relationshipKind: mode === 'relationship' ? options.relationshipKind : 'any',
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (res.status < 500 || err.status === 'failed') window.sessionStorage.removeItem(pendingKey);
        throw new Error(err.error ?? "Generation failed");
      }

      const data = res.status === 202 ? await waitForResult(key) : await res.json();
      window.sessionStorage.removeItem(pendingKey);
      setResult({
        id: data.id,
        characterName: data.characterName,
        workName: data.workName,
        content: data.content,
        shareUrl: data.shareUrl,
        headcanons: data.headcanons,
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Generation could not finish. Please check your request before trying again.');
    } finally {
      submitting.current = false;
      setIsLoading(false);
      void refresh().catch(() => {});
    }
  };

  const requestAiBatch = () => {
    const form = document.getElementById("generator");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (form instanceof HTMLFormElement && !isLoading) form.requestSubmit();
  };

  const Form = relationshipPage ? GeneratorForm : HeroSection;
  const form = (
      <Form
        onGenerate={handleGenerate}
        onInstantPreview={handleInstantPreview}
        isLoading={isLoading}
        characterName={characterName}
        onCharacterNameChange={setCharacterName}
        workName={workName}
        onWorkNameChange={setWorkName}
        mode={mode} onModeChange={setMode} secondCharacter={secondCharacter} onSecondCharacterChange={setSecondCharacter}
        options={options} onOptionsChange={setOptions}
        error={error} balance={account?.user ? account.balance : undefined}
        needsCredits={Boolean(account?.user && account.balance < 1)}
        paymentsEnabled={account?.capabilities.payments}
        relationshipPage={relationshipPage}
        onBuy={() => { saveDraft(); void buy().catch(cause => setError(cause instanceof Error ? cause.message : 'Checkout is unavailable.')); }}
      />
  );

  if (relationshipPage) {
    const example = relationshipExamples[options.relationshipKind];
    return <>
      <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
        {form}
        <aside className="min-w-0">
          <div aria-live="polite" className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/35">
            <h2 className="text-sm font-semibold text-indigo-800 dark:text-indigo-300">{example.label}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{example.text}</p>
          </div>
          <Link prefetch={false} href="/guides/relationship-headcanon-ideas" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            Read relationship examples <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        </aside>
      </div>
      {(result || instantPreview) && (
        <ShowcaseSection
          result={result}
          instantPreview={instantPreview}
          onRollAgain={handleInstantPreview}
          onUnlockAi={requestAiBatch}
        />
      )}
    </>;
  }

  return (
    <>
      <Navigation />
      {form}
      <ShowcaseSection
        result={result}
        instantPreview={instantPreview}
        staticExamples={STATIC_HEADCANON_EXAMPLES}
        onFandomSelect={setWorkName}
        onRollAgain={handleInstantPreview}
        onUnlockAi={requestAiBatch}
      />
      <FeatureSection />
      <SeoSection />
    </>
  );
}
