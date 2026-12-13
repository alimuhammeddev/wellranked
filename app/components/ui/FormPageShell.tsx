import RevealText from "./RevealText";
import Link from "next/link";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import Eyebrow from "./Eyebrow";

type FormPageShellProps = {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  /** Left-column content under the intro. */
  aside: ReactNode;
  /** The embedded form. */
  form: ReactNode;
  formTitle: string;
  formNote?: string;
};

/**
 * Split layout used by the Contact and Growth Audit pages: persuasive
 * context on the left, the GoHighLevel form in a framed panel on the right.
 */
export default function FormPageShell({
  crumb,
  eyebrow,
  title,
  intro,
  aside,
  form,
  formTitle,
  formNote,
}: FormPageShellProps) {
  preconnect("https://api.leadconnectorhq.com");
  preconnect("https://link.msgsndr.com");

  return (
    <section className="relative overflow-hidden bg-paper pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="rise">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink/30">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="rise [animation-delay:60ms]">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 className="split-reveal mt-6 text-display-lg font-semibold text-ink [animation-delay:120ms]">
              <RevealText>{title}</RevealText>
            </h1>
            <div className="rise mt-6 text-lg leading-relaxed text-muted [animation-delay:180ms]">
              {intro}
            </div>
            <div className="rise mt-10 [animation-delay:240ms]">{aside}</div>
          </div>

          <div className="rise [animation-delay:200ms] lg:col-span-7">
            <div className="overflow-hidden rounded-4xl border border-ink/8 bg-white">
              <div className="flex items-center justify-between gap-4 border-b border-ink/8 px-6 py-5 md:px-8">
                <h2 className="text-lg font-semibold text-ink md:text-xl">{formTitle}</h2>
                <span className="flex items-center gap-2 text-xs font-medium text-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Secure form
                </span>
              </div>
              <div className="p-2 md:p-4">{form}</div>
            </div>
            {formNote && <p className="mt-4 px-2 text-sm text-muted">{formNote}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
