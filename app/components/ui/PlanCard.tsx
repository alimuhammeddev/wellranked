import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

type PlanCardProps = {
  name: string;
  tagline: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
  /** Label shown on the featured card. */
  badge?: string;
  bestFor?: string;
  /** Label in front of bestFor. */
  bestForLabel?: string;
  cta: { label: string; href: string };
  index: number;
};

/**
 * Pricing card. The featured plan is set in ink and lifted, everything else
 * stays quiet on white so the choice is obvious at a glance.
 */
export default function PlanCard({
  name,
  tagline,
  price,
  description,
  features,
  featured = false,
  badge = "Most popular",
  bestFor,
  bestForLabel = "Best for: ",
  cta,
  index,
}: PlanCardProps) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-[1.75rem] p-7 md:p-8 ${
        featured
          ? "bg-ink text-white lg:-my-4 lg:py-12"
          : "border border-ink/10 bg-white text-ink"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          className={`text-sm tabular-nums ${featured ? "text-white/50" : "text-muted"}`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        {featured && (
          <span className="rounded-full bg-sky px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-6 text-2xl font-semibold md:text-[1.75rem]">{name}</h3>
      <p
        className={`mt-1 text-sm font-medium ${featured ? "text-sky" : "text-brand"}`}
      >
        {tagline}
      </p>

      <p className="mt-8 flex items-baseline gap-2">
        <span className="font-display text-5xl font-semibold tracking-[-0.04em] md:text-6xl">
          {price}
        </span>
        <span className={featured ? "text-white/60" : "text-muted"}>/ month</span>
      </p>

      <p className={`mt-6 leading-relaxed ${featured ? "text-white/70" : "text-muted"}`}>
        {description}
      </p>

      {bestFor && (
        <p
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${featured ? "bg-white/8 text-white/80" : "bg-paper text-ink"}`}
        >
          <span className={featured ? "text-white/50" : "text-muted"}>{bestForLabel}</span>
          {bestFor}
        </p>
      )}

      <ul
        className={`mt-8 space-y-3 border-t pt-8 ${featured ? "border-white/10" : "border-ink/10"}`}
      >
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[0.95rem]">
            <span
              className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                featured ? "bg-brand text-white" : "bg-mist text-brand"
              }`}
            >
              <Check size={11} strokeWidth={3} aria-hidden="true" />
            </span>
            <span className={featured ? "text-white/85" : "text-ink/85"}>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-10">
        <Link
          href={cta.href}
          className={`group flex items-center justify-between rounded-full py-2 pl-6 pr-2 font-semibold transition-colors duration-300 ${
            featured
              ? "bg-brand text-white hover:bg-brand-dark"
              : "bg-ink text-white hover:bg-brand"
          }`}
        >
          {cta.label}
          <span className="flex size-9 items-center justify-center rounded-full bg-white text-ink">
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-500 ease-out-expo group-hover:rotate-45"
            />
          </span>
          <span className="sr-only"> – {name}</span>
        </Link>
      </div>
    </article>
  );
}
