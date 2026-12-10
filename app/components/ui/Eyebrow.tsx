import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  /** Optional section index, rendered like "(02)". */
  index?: string;
  tone?: "dark" | "light";
  className?: string;
};

export default function Eyebrow({
  children,
  index,
  tone = "dark",
  className = "",
}: EyebrowProps) {
  const color = tone === "light" ? "text-white/70" : "text-muted";
  const dot = tone === "light" ? "bg-sky" : "bg-brand";

  return (
    <p
      className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] ${color} ${className}`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dot}`} />
      {index && (
        <span className="tabular-nums" aria-hidden="true">
          ({index})
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}
