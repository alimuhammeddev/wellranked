import RevealText from "./components/ui/RevealText";
import Link from "next/link";
import { ButtonLink } from "./components/ui/Button";
import Accent from "./components/ui/Accent";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-paper pb-20 pt-36">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[38vw] font-bold leading-none tracking-[-0.08em] text-ink/[0.04]"
      >
        404
      </span>
      <div className="container-x relative text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Page not found</p>
        <h1 className="split-reveal mx-auto mt-6 max-w-3xl text-display-lg font-semibold text-ink">
          <RevealText>This page didn&apos;t <Accent>rank.</Accent></RevealText>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Contact us
          </ButtonLink>
        </div>
        <p className="mt-10 text-sm text-muted">
          Or read our latest{" "}
          <Link href="/blog" className="font-medium text-ink underline underline-offset-4">
            insights
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
