"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

/**
 * Builds a contents list from the article's h2s (adding ids where missing)
 * and highlights the section currently being read.
 */
export default function TableOfContents({ containerId }: { containerId: string }) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const nodes = Array.from(container.querySelectorAll<HTMLHeadingElement>("h2"));
    const used = new Set<string>();
    const found = nodes.map((node) => {
      let id = node.id || slugify(node.textContent ?? "");
      while (used.has(id)) id = `${id}-x`;
      used.add(id);
      node.id = id;
      return { id, text: node.textContent ?? "" };
    });
    // Reading the DOM is the only source for this list, so state is set here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHeadings(found);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [containerId]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="On this page">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        On this page
      </p>
      <ol className="mt-5 space-y-1 border-l border-ink/10">
        {headings.map((heading) => {
          const isActive = heading.id === active;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors ${
                  isActive
                    ? "border-brand font-medium text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
