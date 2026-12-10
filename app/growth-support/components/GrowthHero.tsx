import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

export default function GrowthSupportHero() {
  return (
    <PageHero
      crumb="Growth Support"
      eyebrow="Growth Support Package"
      watermark="Support"
      title={
        <>
          Keep up with customer enquiries{" "}
          <Accent>without hiring another full-time employee.</Accent>
        </>
      }
      intro={
        <p>
          We help growing businesses respond to customer messages, organise
          enquiries, capture bookings and follow up professionally so no
          opportunity gets lost in a busy inbox.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/contact" size="lg">
            Book Free Support Assessment
          </ButtonLink>
          <ButtonLink href="#pricing" variant="outline" size="lg">
            View Support Packages
          </ButtonLink>
        </>
      }
    />
  );
}
