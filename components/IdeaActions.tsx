"use client";
import { useEffect, useState, useSyncExternalStore, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Copy, ImageDown, PenLine, ArrowUpRight, NotebookPen, Sparkles, X } from "lucide-react";
import { downloadHeadcanonCardPng } from "@/lib/instant-headcanon";
import {
  type Idea,
  openIdea,
  saveIdea,
  serverBook,
  snapshotBook,
  subscribeBook,
  identity,
  titleOf,
} from "@/lib/notebook";

export function useBook() {
  return useSyncExternalStore(subscribeBook, snapshotBook, serverBook);
}
export function IdeaActions({
  idea,
  compact = false,
  sample = false,
  hideSave = false,
}: {
  idea: Idea;
  compact?: boolean;
  sample?: boolean;
  hideSave?: boolean;
}) {
  const router = useRouter();
  const list = useBook(),
    [message, setMessage] = useState(""),
    dialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState<"midnight" | "berry" | "forest">("midnight");
  const saved = list?.some((n) => identity(n) === identity(idea));
  const action = (work: () => void) => {
    setMessage("");
    try {
      work();
    } catch (e) {
      setMessage(
        e instanceof Error && /^(Check your|This idea)/.test(e.message)
          ? e.message
          : "Browser storage unavailable. Copy the text to keep it.",
      );
    }
  };
  const title = titleOf(idea);
  const [showing, setShowing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const art = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (showing && !dialog.current?.open) dialog.current?.showModal();
  }, [showing]);
  useEffect(() => {
    if (showing && art.current)
      downloadHeadcanonCardPng({
        characterName: title,
        workName: idea.fandom,
        content: idea.text,
        badge: "Fan idea",
        theme,
        renderTo: art.current,
      });
  }, [title, showing, idea.text, idea.fandom, theme]);
  return (
    <div className="hc-actions" data-clarity-mask="true">
      {!hideSave &&
        (saved ? (
          <Link className="hc-saved" href="/my-headcanons">
            <Bookmark fill="currentColor" />
            Saved
          </Link>
        ) : (
          <button type="button" onClick={() => action(() => saveIdea(idea))}>
            <Bookmark />
            Save
          </button>
        ))}
      <button
        type="button"
        aria-label="Turn into a scene"
        title="Turn into a scene"
        className={sample ? "min-w-11 justify-center" : undefined}
        onClick={() => action(() => openIdea(idea, "scene"))}
      >
        <PenLine />
        {!sample && "Turn into a scene"}
      </button>
      {!compact && (
        <button
          type="button"
          aria-label="Copy idea"
          title="Copy idea"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(idea.text);
              setMessage("Copied");
            } catch {
              setMessage("Select the text to copy it.");
            }
          }}
        >
          <Copy />
          <span className="copy-label">Copy</span>
        </button>
      )}
      <details
        onToggle={sample ? event => setMenuOpen(event.currentTarget.open) : undefined}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>More</summary>
        {(!sample || menuOpen) && <div className="flex flex-wrap gap-x-2">
          <button type="button" onClick={() => action(() => openIdea(idea, "sheet"))}>
            <NotebookPen />
            Add to worksheet
          </button>
          <button type="button" onClick={() => action(() => openIdea(idea, "similar"))}>
            <Sparkles />
            Generate similar
          </button>
          <button type="button" onClick={() => setShowing(true)}>
            <ImageDown />
            Design card
          </button>
          {!hideSave && (
            <button
              type="button"
              onClick={() =>
                action(() => {
                  const note = saveIdea(idea);
                  router.push("/my-headcanons#edit-" + note.id);
                })
              }
            >
              <Bookmark />
              {idea.second ? "Add to pair" : "Add to character"}
            </button>
          )}
          <Link href="/my-headcanons">
            My Headcanons
            <ArrowUpRight />
          </Link>
        </div>}
      </details>
      {!!message && (
        <p role="status" className="basis-full text-xs">
          {message}
        </p>
      )}
      {showing && <dialog
        onClose={() => setShowing(false)}
        className="hc-dialog"
        ref={dialog}
        aria-label="Design a share card"
      >
        <div className="flex items-center justify-between">
          <strong>Share card</strong>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <canvas role="img" aria-label={title + " · " + idea.text} ref={art} />
        <div className="flex flex-wrap gap-1">
          {(["midnight", "berry", "forest"] as const).map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={t === theme}
              className="capitalize"
              onClick={() => setTheme(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="hc-primary"
          onClick={() =>
            downloadHeadcanonCardPng({
              characterName: title,
              workName: idea.fandom,
              content: idea.text,
              badge: "Fan idea",
              theme,
            })
          }
        >
          <ImageDown />
          Save PNG · 4:5
        </button>
      </dialog>}
    </div>
  );
}
