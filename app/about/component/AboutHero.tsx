import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

export default function AboutHero() {
  return (
    <PageHero
      crumb="About"
      eyebrow="About WellRanked"
      watermark="About"
      title={
        <>
          We built WellRanked for business owners who are{" "}
          <Accent>tired of doing everything themselves.</Accent>
        </>
      }
      intro={
        <>
          <p>
            WellRanked was created to give UK small businesses access to the
            kind of joined-up marketing support that is usually only available
            to larger companies. We help businesses stay visible, trusted and
            active online, without the stress of managing everything yourself.
          </p>
          <p>
            Think of us as your outsourced marketing department. While you focus
            on serving your customers, we look after your website, local SEO,
            Google Business Profile, reviews, content and digital marketing to
            help your business grow.
          </p>
        </>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#our-values" variant="outline" size="lg">
            Our Values
          </ButtonLink>
        </>
      }
    />
  );
}
