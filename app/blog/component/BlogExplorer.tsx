"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import PostCard from "./PostCard";
import type { BlogPost } from "../posts";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function BlogExplorer({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const inCategory = category === "All" || post.category === category;
      const matches =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return inCategory && matches;
    });
  }, [posts, category, deferredQuery]);

  const filters = ["All", ...categories];

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {filters.map((item) => {
            const active = item === category;
            const count =
              item === "All" ? posts.length : posts.filter((p) => p.category === item).length;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  active
                    ? "border-ink text-white"
                    : "border-ink/10 bg-white text-ink hover:border-ink/40"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="category-pill"
                    aria-hidden="true"
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute -inset-px rounded-full bg-ink"
                  />
                )}
                <span className="relative">{item}</span>
                <span
                  className={`relative text-xs tabular-nums transition-colors duration-300 ${active ? "text-sky" : "text-muted"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search articles</span>
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="h-12 w-full rounded-full border border-ink/10 bg-white pl-11 pr-11 text-[0.95rem] text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {results.length === 1 ? "1 article" : `${results.length} articles`}
        {category !== "All" && ` in ${category}`}
        {deferredQuery.trim() && ` matching “${deferredQuery.trim()}”`}
      </p>

      <motion.ul layout className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((post) => (
            <motion.li
              layout
              key={post.slug}
              initial={{ opacity: 0, y: 40, clipPath: "inset(30% -2rem -2rem -2rem)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0% -2rem -2rem -2rem)" }}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <PostCard post={post} headingLevel="h3" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {results.length === 0 && (
        <div className="rounded-[1.75rem] bg-white p-10 text-center">
          <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
            No articles found.
          </p>
          <p className="mt-2 text-muted">Try a different search term or category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
