import { Building2, TrendingUp, Users2 } from "lucide-react";
import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";

const highlights = [
  {
    title: "One Marketing Partner",
    description: "Everything your business needs managed in one place.",
    icon: Users2,
  },
  {
    title: "Practical Growth",
    description: "Focused on visibility, trust and generating more enquiries.",
    icon: TrendingUp,
  },
  {
    title: "Built for UK SMEs",
    description: "Affordable solutions designed for independent businesses.",
    icon: Building2,
  },
];

export default function WhyWellrankedHero() {
  return (
    <PageHero
      crumb="Why WellRanked"
      eyebrow="Why WellRanked"
      watermark="Why us"
      title={
        <>
          Because small businesses need <Accent>more than another agency.</Accent>
        </>
      }
      intro={
        <p>
          Traditional agencies often sell individual services, while
          freelancers usually solve one problem at a time. WellRanked gives you
          one joined-up marketing team that keeps your business visible, trusted
          and consistently active online.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#why-grid" variant="outline" size="lg">
            Why Choose Us
          </ButtonLink>
        </>
      }
    >
      <ul className="grid gap-3 md:grid-cols-3">
        {highlights.map(({ title, description, icon: Icon }, index) => (
          <li
            key={title}
            className="rise flex items-start gap-5 rounded-[1.5rem] border border-ink/8 bg-white p-6"
            style={{ animationDelay: `${300 + index * 80}ms` }}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
              <Icon size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                {title}
              </span>
              <span className="mt-1 block leading-relaxed text-muted">{description}</span>
            </span>
          </li>
        ))}
      </ul>
    </PageHero>
  );
}
