type LeadHighlightProps = {
  /** Use "dark" when the text sits on an ink background. */
  tone?: "light" | "dark";
  children?: React.ReactNode;
};

/**
 * Bold, marker-underlined emphasis for the key "generate more leads" message.
 */
export default function LeadHighlight({
  tone = "light",
  children = "generate more leads",
}: LeadHighlightProps) {
  const text = tone === "dark" ? "text-white" : "text-ink";
  const marker = tone === "dark" ? "bg-sky/40" : "bg-brand/25";

  return (
    <strong
      className={`relative inline-block whitespace-nowrap font-semibold ${text}`}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className={`absolute inset-x-[-0.15em] bottom-[0.08em] z-0 h-[0.42em] rounded-sm ${marker}`}
      />
    </strong>
  );
}
