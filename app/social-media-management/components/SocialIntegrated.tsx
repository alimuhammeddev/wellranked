import { Bot, Globe, MapPin, MessageSquare } from "lucide-react";
import Eyebrow from "../../components/ui/Eyebrow";
import RevealText from "../../components/ui/RevealText";
import { ButtonLink } from "../../components/ui/Button";

const connections = [
  { label: "Professional website", icon: Globe },
  { label: "Google visibility", icon: MapPin },
  { label: "Customer enquiries", icon: MessageSquare },
  { label: "Business automation", icon: Bot },
];

export default function SocialIntegrated() {
  return (
    <section className="bg-ink section-y text-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow index="07" tone="light">
            Optional integrated services
          </Eyebrow>
          <h2 className="split-reveal mt-6 text-display-md font-semibold">
            <RevealText>
              More than social media. <span className="font-serif font-normal italic text-sky">A connected growth strategy.</span>
            </RevealText>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Your social media should not work in isolation. WellRanked can
            connect your content with a professional website, Google
            visibility, customer enquiries and business automation, helping
            you attract more leads and customers while reducing manual work
            online.
          </p>
          <ButtonLink href="/package-section" variant="light" className="mt-8">
            Explore our growth packages
          </ButtonLink>
          <p className="mt-5 max-w-xl text-sm text-white/50">
            Website, SEO, CRM automation and paid advertising are separate
            services or part of our growth packages. They are not included in
            standalone Social plans.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 lg:col-span-5">
          {connections.map(({ label, icon: Icon }) => (
            <li key={label} className="card-reveal rounded-[1.5rem] border border-white/10 p-6">
              <Icon size={22} aria-hidden="true" className="text-sky" />
              <p className="mt-8 font-display text-lg font-semibold leading-tight">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
