"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

function track(name: string, params?: Record<string, string>) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}

/**
 * Conversion events for the Social page, sent through the existing GA4 tag.
 * Only placement and plan names are sent, never personal details. Booking
 * start/confirmation are tracked inside the booking tool and CRM.
 */
export default function SocialTracking() {
  useEffect(() => {
    track("social_page_view");

    // pricing_view: once, when the packages section is first seen.
    const pricing = document.querySelector('[data-section="pricing"]');
    let observer: IntersectionObserver | undefined;
    if (pricing) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            track("pricing_view");
            observer?.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      observer.observe(pricing);
    }

    // audit_cta_click: any Growth Audit link, with where it sits and which plan.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname === "/growth-audit") {
        track("audit_cta_click", {
          placement: link.closest<HTMLElement>("[data-placement]")?.dataset.placement ?? "other",
          plan: url.searchParams.get("plan_interest") ?? "none",
        });
      } else if (url.searchParams.get("existing_client") === "true") {
        track("existing_client_cta_click");
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      observer?.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
