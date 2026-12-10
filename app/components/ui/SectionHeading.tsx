import RevealText from "./RevealText";
import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";
import Reveal from "../Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "split" | "left" | "center";
  className?: string;
  action?: ReactNode;
};

/**
 * Editorial section header. "split" puts the title on the left and the intro
 * on the right on large screens, which keeps long sections from feeling
 * centre-stacked and templated.
 */
export default function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  tone = "dark",
  align = "split",
  className = "",
  action,
}: SectionHeadingProps) {
  const titleColor = tone === "light" ? "text-white" : "text-ink";
  const introColor = tone === "light" ? "text-white/70" : "text-muted";

  if (align === "center") {
    return (
      <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
        <Eyebrow index={index} tone={tone} className="justify-center">
          {eyebrow}
        </Eyebrow>
        <h2 className={`split-reveal mt-6 text-display-md font-semibold ${titleColor}`}>
          <RevealText>{title}</RevealText>
        </h2>
        {intro && (
          <p className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed ${introColor}`}>
            {intro}
          </p>
        )}
        {action && <div className="mt-8 flex justify-center">{action}</div>}
      </Reveal>
    );
  }

  if (align === "left") {
    return (
      <Reveal className={`max-w-3xl ${className}`}>
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2 className={`split-reveal mt-6 text-display-md font-semibold ${titleColor}`}>
          <RevealText>{title}</RevealText>
        </h2>
        {intro && (
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${introColor}`}>
            {intro}
          </p>
        )}
        {action && <div className="mt-8">{action}</div>}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={`grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}
    >
      <div className="lg:col-span-7">
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2 className={`split-reveal mt-6 text-display-md font-semibold ${titleColor}`}>
          <RevealText>{title}</RevealText>
        </h2>
      </div>
      {(intro || action) && (
        <div className="lg:col-span-5 lg:pb-2">
          {intro && (
            <p className={`text-lg leading-relaxed ${introColor}`}>{intro}</p>
          )}
          {action && <div className="mt-6">{action}</div>}
        </div>
      )}
    </Reveal>
  );
}
