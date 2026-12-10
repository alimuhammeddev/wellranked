import LeadHighlight from "../../components/ui/LeadHighlight";
import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

export default function IndustriesHero() {
  return (
    <PageHero
      crumb="Industries"
      eyebrow="Industries we help"
      watermark="Sectors"
      title={
        <>
          Built for service businesses that depend on{" "}
          <Accent>trust &amp; local enquiries.</Accent>
        </>
      }
      intro={
        <p>
          WellRanked helps UK SMEs improve their visibility, build customer
          trust and <LeadHighlight /> through websites, SEO, Google
          Business optimisation and digital marketing.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#industries" variant="outline" size="lg">
            Explore Industries
          </ButtonLink>
        </>
      }
    />
  );
}
