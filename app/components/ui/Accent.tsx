import type { ReactNode } from "react";

/** Editorial serif-italic emphasis used inside display headings. */
export default function Accent({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "sky" | "inherit";
}) {
  const color =
    tone === "brand" ? "text-brand" : tone === "sky" ? "text-sky" : "";
  return (
    <em
      className={`font-serif font-normal italic tracking-[-0.01em] ${color}`}
    >
      {children}
    </em>
  );
}
