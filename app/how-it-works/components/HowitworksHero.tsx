import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

export default function HowItWorksHero() {
  return (
    <PageHero
      crumb="How It Works"
      eyebrow="How it works"
      watermark="Process"
      title={
        <>
          A simple process <Accent>built for busy business owners.</Accent>
        </>
      }
      intro={
        <p>
          We have designed our process to make marketing straightforward. From
          your free Growth Audit to ongoing monthly support, every step is
          focused on helping your business grow without adding more work to
          your day.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#process" variant="outline" size="lg">
            See The Process
          </ButtonLink>
        </>
      }
    />
  );
}
