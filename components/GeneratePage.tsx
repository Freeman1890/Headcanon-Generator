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
import { SHOWCASE_EXAMPLES } from "@/lib/home-examples";
import { useAccount } from "@/components/AccountProvider";
import { CommerceError, commerceRequest, type HeadcanonResult, type GenerationMode } from "@/lib/commerce";
import {
  DEFAULT_GENERATION_OPTIONS,
  type GenerationOptions,
} from "@/commerce/src/config/generation-options";
import { readGeneratorDraft } from "@/lib/generator-draft";
import { generateInstantPreview, type InstantPreviewResult } from "@/lib/instant-headcanon";

import { ExamplePreview } from "./ExamplePreview";

function rememberDraft(key: string, draft: object) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(draft));
  } catch {
    /* The in-memory form and free tool continue to work. */
  }
}

export function GeneratePage({ relationshipPage = false }: { relationshipPage?: boolean }) {
  const defaultMode = relationshipPage ? "relationship" : undefined;
  const [imported, setImported] = useState(false);
  const draftKey = relationshipPage
    ? "headcanon-relationship-draft"
    : "headcanon-input-draft" + (imported ? ":idea" : "");
  const pendingKey = relationshipPage
    ? "headcanon-relationship-pending-request"
    : "headcanon-pending-request";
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
  const [pending, setPending] = useState(false);
  const clearRequest = useCallback(() => {
    window.sessionStorage.removeItem(pendingKey);
    setPending(false);
  }, [pendingKey]);
  const { account, refresh, openLogin, buy } = useAccount();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!relationshipPage && !imported && location.hash === "#continue-idea") {
        setImported(true);
        return;
      }
      let saved: unknown = null;
      try {
        saved = JSON.parse(window.sessionStorage.getItem(draftKey) || "null");
      } catch {
        /* No usable stored draft. */
      }
      const draft = readGeneratorDraft(window.location.search, saved, defaultMode);
      setCharacterName(draft.characterName);
      setWorkName(draft.workName);
      setSecondCharacter(draft.secondCharacter);
      setMode(draft.mode);
      setOptions({
        relationshipKind: draft.relationshipKind,
        tone: draft.tone,
        scenario: draft.scenario,
        canon: draft.canon,
        context: draft.context,
      });
      setDraftReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [defaultMode, draftKey, imported, relationshipPage]);

  useEffect(() => {
    if (draftReady) rememberDraft(draftKey, { characterName, workName, secondCharacter, mode, ...options });
  }, [draftReady, characterName, workName, secondCharacter, mode, options, draftKey]);

  const saveDraft = () => {
    rememberDraft(draftKey, { characterName, workName, secondCharacter, mode, ...options });
  };

  const waitForResult = useCallback(
    async (key: string): Promise<HeadcanonResult> => {
      for (let attempt = 0; attempt < 40; attempt++) {
        let data: HeadcanonResult;
        try {
          data = await commerceRequest<HeadcanonResult>(`/api/generations/${key}`);
        } catch (cause) {
          if (cause instanceof CommerceError && cause.status === 404) clearRequest();
          throw cause;
        }
        if (data.status === "succeeded") return data;
        if (data.status === "failed") {
          clearRequest();
          throw new Error(data.error || "Generation failed. No credit was charged.");
        }
        await new Promise((resolve) => window.setTimeout(resolve, 2500));
      }
      throw new Error(
        "Your request is still being checked. Refresh this page to check the same request, without another charge.",
      );
    },
    [clearRequest],
  );

  useEffect(() => {
    let key: string | null;
    try {
      key = window.sessionStorage.getItem(pendingKey);
    } catch {
      return;
    }
    if (!key) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (submitting.current) return;
      setPending(true);
      submitting.current = true;
      setIsLoading(true);
      void waitForResult(key)
        .then((data) => {
          if (!cancelled) {
            setResult(data);
            clearRequest();
          }
        })
        .catch((cause) => {
          if (!cancelled)
            setError(cause instanceof Error ? cause.message : "Could not check your previous request.");
        })
        .finally(() => {
          if (!cancelled) {
            submitting.current = false;
            setIsLoading(false);
            void refresh().catch(() => {});
          }
        });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pendingKey, refresh, waitForResult, clearRequest]);

  useEffect(() => {
    if (result || instantPreview)
      document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const empty =
      !characterName.trim() && !workName.trim() && (mode !== "relationship" || !secondCharacter.trim());
    const demoName = mode === "relationship" ? "Mira" : mode === "oc" ? "Iris" : "Gojo Satoru";
    const { preview, templates } = generateInstantPreview(
      {
        characterName: empty
          ? demoName
          : characterName.trim() || (mode === "relationship" ? "Character A" : "Your Character"),
        secondCharacter:
          mode === "relationship" ? secondCharacter.trim() || (empty ? "Rowan" : "Character B") : undefined,
        workName: empty && mode === "character" ? "Jujutsu Kaisen" : workName.trim() || undefined,
        mode,
        relationshipKind: mode === "relationship" ? options.relationshipKind : "any",
        tone: options.tone,
        scenario: options.scenario,
        context: options.context,
        canon: options.canon,
        similar: imported,
      },
      lastInstantTemplates,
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
      if ((current.review || current.user) && !current.capabilities.generation) {
        setError("Live AI is unavailable. You can still try the free templates. No credits were charged.");
        return;
      }
      if (!current.user) {
        openLogin();
        return;
      }
      if (!key && current.balance < 1) {
        setError(
          current.capabilities.payments
            ? "Buy credits to generate your five ideas."
            : "You need 1 credit to generate. Credit purchases are temporarily paused.",
        );
        return;
      }
      if (key) {
        const data = await waitForResult(key);
        setResult(data);
        clearRequest();
        return;
      }
      key = crypto.randomUUID();
      window.sessionStorage.setItem(pendingKey, key);
      setPending(true);
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": current.csrfToken || "",
          "idempotency-key": key,
        },
        body: JSON.stringify({
          characterName: characterName.trim(),
          workName: workName.trim() || undefined,
          mode,
          secondCharacter,
          ...options,
          relationshipKind: mode === "relationship" ? options.relationshipKind : "any",
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (res.status < 500 || err.status === "failed") clearRequest();
        throw new Error(err.error ?? "Generation failed");
      }

      const data = res.status === 202 ? await waitForResult(key) : await res.json();
      clearRequest();
      setResult({
        id: data.id,
        input: {
          characterName,
          workName,
          mode,
          secondCharacter: mode === "relationship" ? secondCharacter : undefined,
          ...options,
        },
        characterName: data.characterName,
        workName: data.workName,
        content: data.content,
        shareUrl: data.shareUrl,
        headcanons: data.headcanons,
      });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Generation could not finish. Please check your request before trying again.",
      );
    } finally {
      submitting.current = false;
      setIsLoading(false);
      void refresh().catch(() => {});
    }
  };

  const requestAiBatch = () => {
    const form = document.getElementById("generator");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (form instanceof HTMLFormElement) form.querySelector("input")?.focus({ preventScroll: true });
  };

  const Form = relationshipPage ? GeneratorForm : HeroSection;
  const form = (
    <Form
      example={
        <ExamplePreview
          home={!relationshipPage}
          key={mode + options.relationshipKind}
          mode={mode}
          relationship={options.relationshipKind}
        />
      }
      pending={pending}
      onGenerate={handleGenerate}
      onInstantPreview={handleInstantPreview}
      isLoading={isLoading}
      characterName={characterName}
      onCharacterNameChange={setCharacterName}
      workName={workName}
      onWorkNameChange={setWorkName}
      mode={mode}
      onModeChange={setMode}
      secondCharacter={secondCharacter}
      onSecondCharacterChange={setSecondCharacter}
      options={options}
      onOptionsChange={(next) =>
        setOptions(
          next.tone === "romantic" &&
            mode === "relationship" &&
            ["friendship", "rivals"].includes(next.relationshipKind)
            ? { ...next, tone: "any" }
            : next,
        )
      }
      error={error}
      balance={account?.user ? account.balance : undefined}
      needsCredits={Boolean(account?.user && account.balance < 1)}
      review={account?.review}
      paymentsEnabled={account?.review ? undefined : account?.capabilities.payments}
      relationshipPage={relationshipPage}
      onBuy={() => {
        saveDraft();
        void buy().catch((cause) =>
          setError(cause instanceof Error ? cause.message : "Checkout is unavailable."),
        );
      }}
    />
  );

  if (relationshipPage) {
    return (
      <>
        {form}
        <Link className="studio-guide" href="/guides/relationship-headcanon-ideas">
          Read relationship examples <ArrowRight size={18} />
        </Link>
        {(result || instantPreview) && (
          <ShowcaseSection
            result={result}
            instantPreview={instantPreview}
            onRollAgain={handleInstantPreview}
            onUnlockAi={requestAiBatch}
          />
        )}
      </>
    );
  }

  return (
    <>
      <Navigation />
      {imported && (
        <p className="p-3 text-center text-sm">
          Free rolls match the character and tone. AI also uses your original idea.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => {
              location.hash = "generator";
              location.reload();
            }}
          >
            Return to your regular draft
          </button>
        </p>
      )}
      {form}
      <ShowcaseSection
        result={result}
        instantPreview={instantPreview}
        staticExamples={SHOWCASE_EXAMPLES}
        recommendTools
        onFandomSelect={setWorkName}
        onRollAgain={handleInstantPreview}
        onUnlockAi={requestAiBatch}
      />
      <FeatureSection />
      <SeoSection />
    </>
  );
}
