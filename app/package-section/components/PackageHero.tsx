import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

export default function PackagesHero() {
  return (
    <PageHero
      crumb="Growth Packages"
      eyebrow="Packages & pricing"
      watermark="Pricing"
      title={
        <>
          Simple marketing packages{" "}
          <Accent>built for busy business owners.</Accent>
        </>
      }
      intro={
        <p>
          Choose the level of support your business needs. Every package is
          designed to remove stress, improve trust and help your business become
          easier to find and easier to choose.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#compare" variant="outline" size="lg">
            Compare Packages
          </ButtonLink>
        </>
      }
    />
  );
}
