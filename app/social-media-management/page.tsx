import JsonLd from "../components/JsonLd";
import FinalCTA from "../components/CTA";
import Accent from "../components/ui/Accent";
import FAQSection from "../about/component/FAQ";
import { SITE_URL, createBreadcrumbSchema, createPageMetadata } from "../seo";
import { SOCIAL_PATH, socialAuditHref, socialFaqs, socialPlans } from "../lib/social";
import SocialHero from "./components/SocialHero";
import SocialBenefits from "./components/SocialBenefits";
import SocialInclusions from "./components/SocialInclusions";
import SocialSamples from "./components/SocialSamples";
import SocialPackages from "./components/SocialPackages";
import SocialProcess from "./components/SocialProcess";
import SocialIndustries from "./components/SocialIndustries";
import SocialIntegrated from "./components/SocialIntegrated";
import SocialTracking from "./components/SocialTracking";

const description =
  "Get professional social media management, content creation and video editing from £245/month. Book your free Growth Audit with WellRanked.";

export const metadata = createPageMetadata(
  "Social Media Management for UK Businesses | WellRanked",
  description,
  SOCIAL_PATH,
  {
    image: {
      url: "/images/social.PNG",
      alt: "Branded social media designs created by WellRanked",
      width: 1536,
      height: 1024,
    },
  },
);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Management",
  serviceType: "Social media management",
  description,
  url: `${SITE_URL}${SOCIAL_PATH}`,
  areaServed: { "@type": "Country", name: "United Kingdom" },
  provider: { "@type": "Organization", name: "WellRanked", url: SITE_URL },
  offers: socialPlans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: plan.scope,
    price: plan.price.replace(/[^0-9.]/g, ""),
    priceCurrency: "GBP",
    url: `${SITE_URL}${SOCIAL_PATH}#packages`,
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: socialFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function SocialMediaManagementPage() {
  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Social Media Management", SOCIAL_PATH)} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <SocialTracking />

      <SocialHero />
      <SocialBenefits />
      <SocialInclusions />
      <SocialSamples />
      <SocialPackages />
      <SocialProcess />
      <SocialIndustries />
      <SocialIntegrated />
      <FAQSection
        index="08"
        faqs={socialFaqs}
        title={
          <>
            Questions about <Accent>WellRanked Social.</Accent>
          </>
        }
        intro="Straight answers to the questions business owners ask us most about social media management."
      />
      <div data-placement="final">
        <FinalCTA
          title={
            <>
              Ready to make social media <Accent tone="sky">work for your business?</Accent>
            </>
          }
          intro="Let's identify your best opportunities and show you how we can help. Free Growth Audit. No obligation."
          primary={{ label: "Book a free Growth Audit", href: socialAuditHref() }}
          secondary={{ label: "View social media packages", href: "#packages" }}
        />
      </div>
    </>
  );
}
