import SectionHeading from "./ui/SectionHeading";
import Accent from "./ui/Accent";
import PainStack, { type PainPoint } from "./home/PainStack";

const painPoints: PainPoint[] = [
  {
    tag: "Website",
    before: "Your site hasn't changed in months.",
    after: "We keep it fresh, fast, and working while you sleep.",
  },
  {
    tag: "Google",
    before: "Customers can't find you searching.",
    after: "We climb the rankings so they find you first.",
  },
  {
    tag: "Reviews",
    before: "Good reviews only trickle in by luck.",
    after: "We turn every happy customer into a 5-star review.",
  },
  {
    tag: "Social",
    before: "Social media eats an evening every week.",
    after: "We design it, post it, and keep it on schedule.",
  },
];

export default function PainSection() {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="The challenge"
          title={
            <>
              Running a business is already hard enough.{" "}
              <Accent>Marketing should not be another full-time job.</Accent>
            </>
          }
          intro="Four jobs that quietly eat into your week, and what happens when each one comes off your plate and runs in the background."
        />

        <div className="mt-16 md:mt-20">
          <PainStack rows={painPoints} />
        </div>
      </div>
    </section>
  );
}
