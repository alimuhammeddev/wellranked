import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const steps = [
  {
    title: "Book your free Growth Audit",
    description:
      "Tell us about your business, goals and current online presence. We'll recommend the right next step.",
  },
  {
    title: "Build your content strategy",
    description:
      "Once you choose a plan, we learn your brand, audience and services and prepare a content calendar.",
  },
  {
    title: "Approve and publish",
    description:
      "Share your photos and footage. We create your content, send it for approval and publish to agreed channels.",
  },
  {
    title: "Track and improve",
    description:
      "We review performance, explain what is working and refine your content plan each month.",
  },
];

export default function SocialProcess() {
  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="How it works"
          title={
            <>
              Four simple steps, <Accent>no guesswork.</Accent>
            </>
          }
          intro="What happens after you book, what we need from you and how every piece of content is approved before it goes live."
        />

        <ol className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, description }, i) => (
            <Reveal card as="li" key={title} delay={i * 0.05} className="h-full">
              <div
                className={`flex h-full flex-col rounded-[1.75rem] p-7 md:p-8 ${
                  i === 0 ? "bg-brand text-white" : "border border-ink/10 bg-paper text-ink"
                }`}
              >
                <span
                  className={`font-display text-5xl font-semibold tracking-[-0.05em] tabular-nums ${
                    i === 0 ? "text-white/40" : "text-ink/15"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-10 text-xl font-semibold leading-tight">{title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 0 ? "text-white/80" : "text-muted"}`}>
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
