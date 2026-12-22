import {
  BarChart3,
  CalendarClock,
  Clapperboard,
  Compass,
  LayoutGrid,
  MessagesSquare,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import Accent from "../../components/ui/Accent";

const inclusions = [
  {
    title: "Content strategy",
    description: "A monthly plan tailored to your brand, audience, business goals and available content.",
    icon: Compass,
  },
  {
    title: "Graphic design & carousels",
    description:
      "Professional branded visuals that explain your services, showcase your expertise and make your business memorable.",
    icon: LayoutGrid,
  },
  {
    title: "Reels & video editing",
    description:
      "Turn supplied footage into engaging short-form videos, with captions, effective hooks and clear calls to action.",
    icon: Clapperboard,
  },
  {
    title: "Scheduling & publishing",
    description: "We prepare captions, optimise posts and schedule approved content on the agreed platforms.",
    icon: CalendarClock,
  },
  {
    title: "Community engagement",
    description:
      "On eligible packages, we help manage routine comments and messages within an agreed scope.",
    icon: MessagesSquare,
  },
  {
    title: "Performance insights",
    description:
      "Understand what is working with monthly performance summaries and recommendations for future content.",
    icon: BarChart3,
  },
];

const platforms = [
  { name: "Instagram", note: "Posts, carousels and Reels" },
  { name: "Facebook", note: "Posts, carousels and video" },
  { name: "TikTok", note: "Short-form video" },
  { name: "YouTube", note: "Long-form on Social Accelerator" },
];

export default function SocialInclusions() {
  return (
    <section id="services" className="scroll-mt-24 bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="What's included"
          title={
            <>
              Everything handled, <Accent>from plan to post.</Accent>
            </>
          }
          intro="A complete social media service: we plan it, make it, publish it and show you what it's doing."
        />

        <ul className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {inclusions.map(({ title, description, icon: Icon }, i) => (
            <Reveal card as="li" key={title} delay={(i % 3) * 0.05} className="h-full">
              <div className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-paper p-7 transition-colors duration-500 hover:border-brand md:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-sm tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-10 text-xl font-semibold text-ink md:text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="card-reveal mt-6 grid gap-8 rounded-[1.75rem] bg-paper p-7 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">
              The right platforms for your business
            </h3>
            <p className="mt-4 leading-relaxed text-muted">
              Instagram, Facebook, TikTok and YouTube. We recommend the channels
              that suit your audience, your objectives and your chosen plan,
              rather than spreading your business too thin.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:col-span-6">
            {platforms.map(({ name, note }) => (
              <li key={name} className="rounded-2xl bg-white px-5 py-4">
                <p className="font-display text-lg font-semibold text-ink">{name}</p>
                <p className="mt-0.5 text-sm text-muted">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
