"use client";

import { ArrowRight, ChevronDown, RefreshCw, Sparkles, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GenerationMode, RelationshipKind } from "@/commerce/src/config/generation-options";
import { samples, writingSamples } from "@/lib/preview-examples";

export function ExamplePreview({
  home = false,
  mode,
  relationship,
  writing,
}: {
  home?: boolean;
  mode?: GenerationMode;
  relationship?: RelationshipKind;
  writing?: keyof typeof writingSamples;
}) {
  const sample = samples[mode === "relationship" ? (relationship ?? "any") : (mode ?? "character")];
  const ideas = writing ? writingSamples[writing] : sample.ideas;
  const [index, setIndex] = useState(0);
  const [floating, setFloating] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = preview.current;
    const studio = node?.closest(".generator-grid, .writing-studio");
    if (!node || !studio) return;
    const small = window.matchMedia("(max-width: 900px)");
    const update = () => {
      const active = document.activeElement;
      const field =
        active && studio.contains(active) && active.matches("input,textarea,select")
          ? active.getBoundingClientRect()
          : null;
      const coversField = field && field.bottom > 60 && field.top < 160;
      setFloating(
        small.matches &&
          !coversField &&
          node.getBoundingClientRect().bottom < 64 &&
          studio.getBoundingClientRect().bottom > 260,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("focusin", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("focusin", update);
    };
  }, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const PreviewTitle = home ? "div" : "h2";
  const openExamples = () => {
    setExpanded(true);
    dialog.current?.showModal();
  };
  const selected = ideas[index];
  const highlight = "After a failed exam,";
  return (
    <div className="example-preview" ref={preview}>
      <div className="example-head">
        <PreviewTitle className="example-title">
          {writing
            ? "Sample " + (writing === "scenario" ? "scene" : writing) + " · " + (index + 1) + " of 5"
            : "Example results"}
        </PreviewTitle>
        <button type="button" onClick={() => setIndex((index + 1) % ideas.length)}>
          <RefreshCw size={19} /> Next example
        </button>
      </div>
      {!writing && (
        <div className="free-example">
          <span className="sample-label">
            <Zap size={17} /> Free template
          </span>
          <p>{sample.free}</p>
        </div>
      )}
      <div className="custom-example">
        {!writing && (
          <>
            <span className="sample-label custom">
              <Sparkles size={17} /> Custom AI example
            </span>
            <span className="generation-model">Generation: DeepSeek V4.1 Flash · English</span>
            <p className="sample-rule">Example rule: {sample.rule}</p>
          </>
        )}
        <p className="sample-copy" aria-live="polite">
          {selected.startsWith(highlight) ? (
            <>
              <mark>{highlight}</mark>
              {selected.slice(highlight.length)}
            </>
          ) : (
            selected
          )}
        </p>
        <button type="button" className="see-all" onClick={openExamples}>
          See all 5 examples <ArrowRight size={18} />
        </button>
        {floating && (
          <button type="button" className="expand-example" onClick={openExamples}>
            <span>Example · {selected}</span>
            <ChevronDown size={17} /> Expand preview
          </button>
        )}
      </div>
      {writing && (
        <div className="writing-examples">
          <ol className="batch-list">
            {ideas.map((line, i) => (
              <li key={line} aria-current={i === index ? "true" : undefined}>
                <span>0{i + 1}</span>
                {line}
              </li>
            ))}
          </ol>
          <p className="examples-note">
            These examples are prewritten. Your custom batch uses your own inputs.
          </p>
        </div>
      )}
      <div className="mobile-credit">
        <span>5 custom {writing ? "results" : "ideas"} · 1 credit</span>
        <a href="/pricing">$9.90 / 100 credits</a>
      </div>
      <dialog
        className="examples-dialog"
        ref={dialog}
        aria-label="Five free examples"
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {(!home || expanded) && <div>
          <div className="example-head">
            <PreviewTitle className="example-title">5 illustrative examples</PreviewTitle>
            <button aria-label="Close examples" type="button" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <p className="sample-rule">{writing ? "Sample writing" : sample.rule} · Free to preview</p>
          <ol className="batch-list">
            {ideas.map((line, i) => (
              <li key={line}>
                <span>0{i + 1}</span>
                {line}
              </li>
            ))}
          </ol>
          <p className="sample-rule">
            These examples are prewritten. Your custom batch uses your own inputs.
          </p>
        </div>}
      </dialog>
    </div>
  );
}
