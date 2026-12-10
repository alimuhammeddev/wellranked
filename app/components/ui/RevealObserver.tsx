"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks `.split-reveal` headings and `.card-reveal` cards with `data-in` the first time they scroll
 * into view, which starts their word-by-word reveal (see globals.css). One
 * shared IntersectionObserver for the whole page keeps the cost tiny.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Cards arriving together are staggered in reading order.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );
        let card = 0;
        for (const entry of visible) {
          const el = entry.target as HTMLElement;
          if (el.classList.contains("card-reveal")) {
            el.style.setProperty("--card-delay", `${Math.min(card++, 5) * 90}ms`);
          }
          el.setAttribute("data-in", "");
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    );

    const watch = () =>
      document
        .querySelectorAll(".split-reveal:not([data-in]), .card-reveal:not([data-in])")
        .forEach((el) => observer.observe(el));

    watch();
    // Catch headings rendered after navigation or by client components.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(watch);
    });
    mutations.observe(document.getElementById("main") ?? document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
