import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** Slim cross-sell shown under the main growth packages. */
export default function SocialAddOn() {
  return (
    <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-ink/10 bg-white px-6 py-5 sm:flex-row sm:items-center md:px-8">
      <p className="leading-relaxed text-ink">
        <span className="font-semibold">Need someone to manage your social media too?</span>{" "}
        <span className="text-muted">Add WellRanked Social from £225/month.</span>
      </p>
      <Link
        href="/social-media-management#packages"
        className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand"
      >
        View social media packages
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:rotate-45"
        />
      </Link>
    </div>
  );
}
