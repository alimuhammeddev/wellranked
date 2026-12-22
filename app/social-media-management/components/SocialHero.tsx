import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";
import { socialAuditHref } from "../../lib/social";

export default function SocialHero() {
  return (
    <div data-placement="hero">
      <PageHero
        crumb="Social Media Management"
        eyebrow="Social media management for UK businesses"
        watermark="Social"
        title={
          <>
            Be seen. Build trust. <Accent>Win more customers.</Accent>
          </>
        }
        intro={
          <>
            <p>
              Professional social media management for UK businesses. We plan,
              create and publish content that helps you attract the right
              audience and turn interest into enquiries, while you focus on
              running your business.
            </p>
            <p className="font-semibold text-ink">Packages from £245 per month.</p>
          </>
        }
        actions={
          <>
            <ButtonLink href={socialAuditHref()} size="lg">
              Book a free Growth Audit
            </ButtonLink>
            <ButtonLink href="#packages" variant="outline" size="lg">
              View social media packages
            </ButtonLink>
            <p className="w-full text-sm text-muted">
              Free, no-obligation conversation about your business.
            </p>
          </>
        }
      />
    </div>
  );
}
