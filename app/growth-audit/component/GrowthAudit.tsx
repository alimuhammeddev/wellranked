import LeadHighlight from "../../components/ui/LeadHighlight";
import { Check } from "lucide-react";
import LeadConnectorGrowthAuditForm from "./LeadConnectorGrowthAuditForm";
import FormPageShell from "../../components/ui/FormPageShell";
import Accent from "../../components/ui/Accent";

const focusAreas = [
  "Website quality & conversion clarity",
  "Google Business Profile visibility",
  "Review strength & reputation",
  "Local SEO opportunities",
];

const reviewList = [
  "Website quality",
  "Google Business Profile",
  "Review strength",
  "Local SEO basics",
  "Competitor position",
  "Content & social activity",
  "Lead response opportunities",
];

export default function GrowthAuditHero() {
  return (
    <FormPageShell
      crumb="Growth Audit"
      eyebrow="Free Growth Audit"
      title={
        <>
          Get a free review of your{" "}
          <Accent>website &amp; online presence.</Accent>
        </>
      }
      intro={
        <p>
          We will review your website, Google visibility and overall online
          presence to show you what is working, what is missing and what can be
          improved to help your business <LeadHighlight />.
        </p>
      }
      formTitle="Request your free audit"
      formNote="No pressure. No jargon. Just clear advice to help your business grow."
      form={<LeadConnectorGrowthAuditForm />}
      aside={
        <>
          <ul className="space-y-3">
            {focusAreas.map((item) => (
              <li key={item} className="flex items-center gap-3 text-ink">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-[1.75rem] bg-ink p-7 text-white">
            <h2 className="text-xl font-semibold">What we will review</h2>
            <ol className="mt-6 grid gap-x-6 sm:grid-cols-2">
              {reviewList.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-t border-white/10 py-3 text-[0.95rem] text-white/85"
                >
                  <span className="text-xs tabular-nums text-sky">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </>
      }
    />
  );
}
