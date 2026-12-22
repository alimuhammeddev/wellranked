import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "../ui/Button";

const points = ["Content strategy", "Reels & video editing", "Scheduling & publishing"];

/** Homepage service card for WellRanked Social. */
export default function SocialPromo() {
  return (
    <section className="bg-paper pb-20 md:pb-28">
      <div className="container-x">
        <div className="card-reveal grid overflow-hidden rounded-[2rem] bg-white lg:grid-cols-2">
          <div className="relative min-h-64 bg-paper-2 lg:min-h-full">
            <Image
              src="/images/social.PNG"
              alt="Branded social media designs created by WellRanked"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              New service
            </span>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 xl:p-16">
            <p className="text-sm font-semibold text-brand">WellRanked Social</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,1.4rem+2vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
              Social Media Management
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Stay visible, build trust and turn attention into enquiries.
            </p>
            <ul className="mt-7 space-y-2.5">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-ink">
                  <span className="flex size-5 items-center justify-center rounded-full bg-mist text-brand">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/social-media-management">Explore WellRanked Social</ButtonLink>
              <span className="text-sm text-muted">From £245/month</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
