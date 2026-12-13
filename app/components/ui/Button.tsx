import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "dark" | "light" | "outline" | "outline-light";
type Size = "md" | "lg";

const base =
  "group/btn relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold tracking-[-0.01em] transition-[color,border-color,transform] duration-500 ease-out-expo active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white",
  dark: "bg-ink text-white",
  light: "bg-white text-ink",
  outline: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:text-white",
  "outline-light":
    "border border-white/25 bg-transparent text-white hover:border-white hover:text-ink",
};

/** Colour that floods in from the arrow chip on hover. */
const fills: Record<Variant, string> = {
  primary: "bg-ink",
  dark: "bg-brand",
  light: "bg-sky",
  outline: "bg-ink",
  "outline-light": "bg-white",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 pl-6 pr-2 py-2 text-[0.95rem]",
  lg: "min-h-14 pl-7 pr-2.5 py-2.5 text-base",
};

const iconWrap: Record<Variant, string> = {
  primary: "bg-white text-brand group-hover/btn:text-ink",
  dark: "bg-white text-ink group-hover/btn:text-brand",
  light: "bg-ink text-white",
  outline: "bg-ink text-white group-hover/btn:bg-white group-hover/btn:text-ink",
  "outline-light": "bg-white text-ink group-hover/btn:bg-ink group-hover/btn:text-white",
};

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Hide the trailing arrow chip. */
  plain?: boolean;
};

/**
 * Pill button. On hover a fill wipes outwards from the arrow chip, the label
 * rolls to a fresh copy and the arrow exits top-right while a new one enters.
 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  plain = false,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`${base} ${variants[variant]} ${sizes[size]} ${plain ? "pr-6!" : ""} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 rounded-full [clip-path:circle(0%_at_calc(100%-1.6rem)_50%)] transition-[clip-path] duration-700 ease-out-expo group-hover/btn:[clip-path:circle(150%_at_calc(100%-1.6rem)_50%)] ${fills[variant]}`}
      />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      {!plain && (
        <span
          aria-hidden="true"
          className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${size === "lg" ? "size-9" : "size-8"} ${iconWrap[variant]}`}
        >
          <ArrowUpRight
            size={17}
            strokeWidth={2.25}
            className="transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-[150%] group-hover/btn:translate-y-[-150%]"
          />
          <ArrowUpRight
            size={17}
            strokeWidth={2.25}
            className="absolute translate-x-[-150%] translate-y-[150%] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
          />
        </span>
      )}
    </Link>
  );
}

/** Understated inline link: underline draws in, arrow slides through. */
export function TextLink({
  className = "",
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      className={`group/tl inline-flex items-center gap-2 font-semibold ${className}`}
      {...props}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_1px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/tl:bg-size-[100%_1px]">
        {children}
      </span>
      <span aria-hidden="true" className="relative flex size-4 overflow-hidden">
        <ArrowUpRight
          size={16}
          className="transition-transform duration-500 ease-out-expo group-hover/tl:translate-x-full group-hover/tl:-translate-y-full"
        />
        <ArrowUpRight
          size={16}
          className="absolute -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover/tl:translate-x-0 group-hover/tl:translate-y-0"
        />
      </span>
    </Link>
  );
}
