"use client";

import { useEffect, useState } from "react";
import { readGeneratorDraft } from "@/lib/generator-draft";
import type { GenerationMode } from "@/lib/commerce";
import { isLocalizedToolSlug } from "@/lib/locales/types";

// Translated tools share only their own route's names in this tab.
// Merge with the English draft so its tone, scene and story rules survive.
export function useLanguageDraft(
  defaults: { first?: string; second?: string; fandom?: string; mode?: GenerationMode } = {},
) {
  const [first, setFirst] = useState(defaults.first ?? "");
  const [second, setSecond] = useState(defaults.second ?? "");
  const [fandom, setFandom] = useState(defaults.fandom ?? "");
  const [mode, setMode] = useState<GenerationMode>(defaults.mode ?? "character");
  const [key, setKey] = useState("");
  useEffect(() => {
    const slug = location.pathname.replace(/^\/(es|pt|id)(?=\/|$)/, "").slice(1);
    if (slug && !isLocalizedToolSlug(slug)) return;
    const id = !slug
      ? "headcanon-input-draft"
      : slug === "relationship-headcanon-generator"
        ? "headcanon-relationship-draft"
        : "headcanon-tool-draft:" + slug;
    const timer = setTimeout(() => {
      try {
        const stored = sessionStorage.getItem(id);
        if (stored) {
          const draft = readGeneratorDraft("", JSON.parse(stored));
          setFirst(draft.characterName);
          setSecond(draft.secondCharacter);
          setFandom(draft.workName);
          if (!slug) setMode(draft.mode);
        }
        setKey(id);
      } catch {
        /* Private browsing may disallow tab storage. */
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!key) return;
    try {
      const existing = JSON.parse(sessionStorage.getItem(key) || "{}");
      sessionStorage.setItem(
        key,
        JSON.stringify({
          ...existing,
          characterName: first,
          secondCharacter: second,
          workName: fandom,
          mode,
        }),
      );
    } catch {
      /* Keep the form usable in memory. */
    }
  }, [key, first, second, fandom, mode]);
  return { first, setFirst, second, setSecond, fandom, setFandom, mode, setMode };
}
