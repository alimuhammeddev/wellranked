import RevealText from "../../components/ui/RevealText";
import Reveal from "../../components/Reveal";
import Eyebrow from "../../components/ui/Eyebrow";
import Accent from "../../components/ui/Accent";
import FAQList, { type FAQ } from "../../components/ui/FAQList";
import { ButtonLink } from "../../components/ui/Button";

export const aboutFaqs: FAQ[] = [
  {
    question: "Do I need to already have a website?",
    answer:
      "No. If you don't already have a website, we can design and build one as part of your package. If you have an existing website, we'll manage, improve and keep it updated so it continues to support your business.",
  },
  {
    question: "Do you guarantee first page rankings?",
    answer:
      "We use proven local SEO, Google Business Profile optimisation, content improvements and website best practices to improve your visibility. However, rankings depend on factors such as competition, location, website history and search demand, so we don't make unrealistic guarantees.",
  },
  {
    question: "Is ad spend included?",
    answer:
      "No. If your package includes advertising management, we'll handle the campaigns, but the advertising budget itself is billed separately unless otherwise agreed in writing.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "We'll clearly explain your package terms during onboarding. We recommend a minimum commitment period to give your marketing strategy enough time to deliver meaningful results for your business.",
  },
  {
    question: "Who is WellRanked best for?",
    answer:
      "WellRanked is built for UK small businesses, sole traders and independent companies looking for help with website management, Google visibility, reviews, graphics, social media content and lead generation.",
  },
  {
    question: "Will I need to provide all the content?",
    answer:
      "No. We use a simple onboarding questionnaire along with competitor research to create website copy, service pages and marketing content that reflects your business.",
  },
  {
    question: "Do you manage social media completely?",
    answer:
      "Our Growth Partner and Accelerator packages include graphics-based social posting. Full social media management, video creation and influencer campaigns can be discussed as additional services.",
  },
  {
    question: "How quickly can we start?",
    answer:
      "Once we've received your onboarding information and the required account access, we'll begin setup and delivery based on your chosen package.",
  },
];

type FAQSectionProps = {
  faqs?: FAQ[];
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  index?: string;
};

export default function FAQSection({
  faqs = aboutFaqs,
  eyebrow = "Frequently asked questions",
  title = (
    <>
      Everything you need <Accent>before you get started.</Accent>
    </>
  ),
  intro = "We have answered the questions we are asked most often by business owners. If you cannot find what you are looking for, our team is always happy to help.",
  index = "02",
}: FAQSectionProps) {
  return (
    <section className="bg-white section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
            <h2 className="split-reveal mt-6 text-display-md font-semibold text-ink"><RevealText>{title}</RevealText></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{intro}</p>

            <div className="card-reveal mt-10 rounded-[1.75rem] bg-paper p-7">
              <h3 className="text-xl font-semibold text-ink">Still have questions?</h3>
              <p className="mt-2 leading-relaxed text-muted">
                We will be happy to discuss your business, recommend the right
                package and answer any questions before you get started.
              </p>
              <ButtonLink href="/contact" variant="dark" className="mt-6">
                Contact Our Team
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-7">
          <FAQList faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
