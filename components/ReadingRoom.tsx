"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, Shuffle, X, Sparkles, Feather } from "lucide-react";
import { shelves, settings } from "@/lib/reading-shelf";
import { entriesFor, owners, pairs, readingStyle, readingStyles, shelfIdea, fold } from "@/lib/reading";
import { openIdea } from "@/lib/notebook";
import { IdeaActions } from "./IdeaActions";

function edition(key: string) {
  return "/fandom/" + owners[key] + "/" + key;
}
function Story({
  id,
  index,
  byline = true,
  romance = false,
}: {
  id: string;
  index: number;
  byline?: boolean;
  romance?: boolean;
}) {
  const idea = shelfIdea(id, index);
  return (
    <article data-style={readingStyle(index)} className="hc-story">
      <div className="hc-by">
        <span>{romance ? "Romance" : readingStyle(index)}</span>
        {byline && (
          <Link prefetch={false} href={"/fandom/" + owners[id]}>
            {idea.fandom}
          </Link>
        )}
      </div>
      {byline && (
        <h3>
          <Link href={edition(id)} prefetch={false}>
            {shelves[id].name} <ArrowRight size={17} />
          </Link>
        </h3>
      )}
      <p>{idea.text}</p>
      <IdeaActions idea={idea} />
    </article>
  );
}
const categories = ["All", "Anime & manga", "Games", "Books & TV"];
const shelvesByName = (id: string, q: string) =>
  [shelves[id].name, ...shelves[id].alias, ...(pairs[id] || [])].some((word) => fold(word).includes(q));
export function ReadingRoom({ catalog }: { catalog: { slug: string; category: string }[] }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(0),
    [style, setStyle] = useState("All moods");
  const [round, setRound] = useState(0);
  const q = fold(query);
  const matches = catalog.filter(({ slug, category: c }) => {
    const work = settings[slug];
    if (style !== "All moods" && !entriesFor(slug).length) return false;
    return (
      (style !== "Romance" ||
        entriesFor(slug).some(
          (id) =>
            pairs[id] &&
            (!q || shelvesByName(id, q) || [work.name, ...work.alias].some((n) => fold(n).includes(q))),
        )) &&
      (!category || c === ["", "anime", "games", "books-tv"][category]) &&
      (!query.trim() ||
        (!!q &&
          ([work.name, ...work.alias].some((n) => fold(n).includes(q)) ||
            entriesFor(slug).some((id) => shelvesByName(id, q)))))
    );
  });
  const ids = matches
    .flatMap(({ slug }) => {
      const work = settings[slug];
      return entriesFor(slug).filter(
        (id) =>
          (style !== "Romance" || pairs[id]) &&
          (!q || [work.name, ...work.alias].some((n) => fold(n).includes(q)) || shelvesByName(id, q)),
      );
    })
    .sort((a, b) => Number(!!pairs[a]) - Number(!!pairs[b]));
  const ordered = Array.from(
    new Set(["gojo-satoru", "raiden-shogun", "satosugu", "megumi-fushiguro", "stelle", "caitvi", ...ids]),
  ).filter((id) => ids.includes(id));
  const featured = ordered.length
    ? Array.from(
        { length: Math.min(3, ordered.length) },
        (_, i) => ordered[(round * 3 + i) % ordered.length],
      )
    : [];
  const index = (i: number) =>
    (style === "All moods"
      ? ((i + round) % 4) * 2
      : style === "Romance"
        ? 2
        : readingStyles.indexOf(style) * 2) +
    (round % 2);
  const filtered = query.trim() || category !== 0 || style !== "All moods";
  function reset() {
    setCategory(0);
    setQuery("");
    setRound(0);
    setStyle("All moods");
  }
  return (
    <main className="hc-page">
      <div className="hc-wrap">
        <section className="hc-intro-block">
          <div className="hc-kicker">
            <BookOpen size={16} /> 28 fandoms <i /> 30 characters & ships
          </div>
          <h1>Browse Headcanons by Fandom</h1>
          <p className="hc-intro">
            Read a little between the lines. Save a favorite or turn it into your next scene.
          </p>
          <div className="hc-toolbar">
            <label className="hc-search">
              <Search />
              <input
                type="search"
                aria-label="Search fandoms, characters or ships"
                placeholder="Gojo, JJK, CaitVi…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setRound(0);
                }}
              />
            </label>
            <select
              value={style}
              aria-label="Mood"
              onChange={(e) => {
                setStyle(e.target.value);
                setRound(0);
              }}
            >
              {["All moods", ...readingStyles, "Romance"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="hc-tabs">
            {categories.map((c, i) => (
              <button
                key={c}
                aria-pressed={category === i}
                onClick={() => {
                  setCategory(i);
                  setRound(0);
                }}
              >
                {c}
              </button>
            ))}
            {filtered && (
              <button onClick={reset}>
                <X />
                Reset
              </button>
            )}
          </div>
        </section>
        <div role="status" className="sr-only">
          {matches.length} {matches.length === 1 ? "fandom" : "fandoms"}, {ids.length}{" "}
          {ids.length === 1 ? "character or ship" : "characters and ships"}
        </div>
        {featured.length > 0 && (
          <section>
            <div className="hc-between">
              <h2>{filtered ? "Matching headcanons" : "Featured headcanons"}</h2>
              <button onClick={() => setRound((n) => n + 1)}>
                <Shuffle />
                Shuffle
              </button>
            </div>
            <div className="hc-grid">
              {featured.map((id, i) => (
                <Story
                  key={id}
                  id={id}
                  index={style === "All moods" && pairs[id] && round === 0 ? 2 : index(i)}
                  romance={style === "Romance" || (style === "All moods" && !!pairs[id] && round === 0)}
                />
              ))}
            </div>
          </section>
        )}
        {!matches.length && (
          <div className="hc-empty">
            <h2>{query ? "No results for “" + query + "”" : "No results with these filters"}</h2>
            <button onClick={reset}>Clear filters</button> ·{" "}
            <Link href="/#generator">Create your own →</Link>
          </div>
        )}
        {matches.length > 0 && (
          <section className="hc-catalog">
            <div className="hc-between">
              <h2>{filtered ? "Fandoms (" + matches.length + ")" : "All fandoms"}</h2>
              <Link href="/#generator">
                <Sparkles />
                Create your own
              </Link>
            </div>
            <div className="hc-grid">
              {matches.map(({ slug, category: c }) => {
                const work = settings[slug],
                  people = entriesFor(slug).filter((id) => ids.includes(id));
                return (
                  <article className="hc-tile" key={slug}>
                    <small>{categories[["", "anime", "games", "books-tv"].indexOf(c)]}</small>
                    <h3>
                      <Link prefetch={false} href={"/fandom/" + slug}>
                        {work.name} <ArrowRight size={16} />
                      </Link>
                    </h3>
                    <p>
                      {people.length
                        ? shelves[people[0]].lines[style === "All moods" ? 1 : index(0) ^ 1]
                        : "Someone " + work.lines[0] + "."}
                    </p>
                    <div className="hc-people">
                      {people.map((id) => (
                        <Link key={id} prefetch={false} href={edition(id)}>
                          {shelves[id].name}
                        </Link>
                      ))}
                      {!people.length && (
                        <Link prefetch={false} href={"/fandom/" + slug}>
                          Read & create →
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
        {!filtered && (
          <section className="hc-catalog">
            <h2>Recently added ideas</h2>
            <div className="hc-grid">
              {["stelle", "satosugu", "anya-forger"].map((id, i) => (
                <Story key={id} id={id} index={i * 2 + 1} />
              ))}
            </div>
          </section>
        )}
        <p className="hc-meta mt-8">
          AI-assisted fan interpretations. These moments are invented. Free rolls use saved writing prompts.
          Optional custom generation uses DeepSeek V4.1 Flash.
        </p>
      </div>
    </main>
  );
}

export function CharacterShelf({ id }: { id: string }) {
  const [pick, setPick] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const first = [0, 2, 6];
  const order = [...first, ...shelves[id].lines.map((_, i) => i).filter((i) => !first.includes(i))].filter(
    (i) => i < shelves[id].lines.length && (pick === "All" || readingStyle(i) === pick),
  );
  const [problem, setProblem] = useState("");
  return (
    <section className="hc-shelf character-list" aria-label="Little moments">
      <p className="hc-meta sr-only">AI-assisted fan ideas · Unofficial and free to read</p>
      <div className="hc-tabs">
        {["All", ...readingStyles].map((label) => (
          <button
            key={label}
            aria-pressed={pick === label}
            onClick={() => {
              setPick(label);
              setExpanded(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="hc-grid">
        {order.map((i, pos) => (
          <div key={i} hidden={pick === "All" && !expanded && pos >= 3}>
            <Story id={id} index={i} byline={false} />
          </div>
        ))}
      </div>
      <div className="hc-between">
        <a href="#reading-notes">Read the writing notes ↓</a>
        {pick === "All" && order.length > 3 && (
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show fewer" : "Show all " + order.length + " ideas"}
          </button>
        )}
        <button
          type="button"
          className="design-button"
          onClick={() => {
            try {
              openIdea(shelfIdea(id, order[0] ?? 0), "similar");
            } catch (cause) {
              setProblem(cause instanceof Error ? cause.message : "Unable to open this idea.");
            }
          }}
        >
          Create a similar idea
        </button>
      </div>
      {problem && <p role="alert">{problem}</p>}
      <p className="hc-meta">AI-assisted fan interpretations · Unofficial and free to read</p>
    </section>
  );
}
export function HubShelf({ slug }: { slug: string }) {
  const ids = entriesFor(slug);
  return (
    <section className="hc-shelf hc-wrap">
      <div className="hc-kicker">
        <Feather size={15} /> Fan interpretations · AI-assisted
      </div>
      <div className="hc-between">
        <h2>{settings[slug].name} headcanons</h2>
        <Link href="#free-ideas">
          Free generator <ArrowRight />
        </Link>
      </div>
      <div className="hc-grid">
        {ids.map((id, i) => (
          <Story id={id} index={pairs[id] ? 2 : (i % 4) * 2} key={id} />
        ))}
        {ids.length < 2 &&
          settings[slug].lines.slice(0, 2).map((line, i) => {
            const idea = {
              name: "Your character",
              text: "Your character " + line + ".",
              fandom: settings[slug].name,
            };
            return (
              <article className="hc-story" key={line} data-style={i ? "Fluff" : "Daily life"}>
                <div className="hc-by">
                  <span>Scene starter {i + 1}</span>
                </div>
                <p>{idea.text}</p>
                <IdeaActions idea={idea} />
              </article>
            );
          })}
      </div>
    </section>
  );
}
