import PageHero from "../../components/ui/PageHero";
import Accent from "../../components/ui/Accent";
import { ButtonLink } from "../../components/ui/Button";
import { services } from "../../lib/services";

export default function ServicesHero() {
  return (
    <PageHero
      crumb="Services"
      eyebrow="Digital growth services"
      watermark="Services"
      title={
        <>
          Everything your business needs <Accent>to grow online.</Accent>
        </>
      }
      intro={
        <p>
          Whether you need a better website, stronger Google rankings, more
          customer enquiries or ongoing marketing support, WellRanked provides
          practical digital marketing services that help UK businesses grow with
          confidence.
        </p>
      }
      actions={
        <>
          <ButtonLink href="/growth-audit" size="lg">
            Book Your Free Growth Audit
          </ButtonLink>
          <ButtonLink href="#services" variant="outline" size="lg">
            See What We Can Improve
          </ButtonLink>
        </>
      }
    >
      <nav aria-label="Jump to a service">
        <ul className="flex flex-wrap gap-2">
          {services.map((service, index) => (
            <li
              key={service.id}
              className="rise"
              style={{ animationDelay: `${280 + index * 40}ms` }}
            >
              <a
                href={`#${service.id}`}
                className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <service.icon size={15} aria-hidden="true" />
                {service.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
