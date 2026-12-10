import { Check, Mail, MapPin, Phone } from "lucide-react";
import LeadConnectorForm from "./LeadConnectorForm";
import FormPageShell from "../../components/ui/FormPageShell";
import Accent from "../../components/ui/Accent";
import { contact } from "../../lib/site";

const promises = [
  "Free Growth Audit",
  "Tailored recommendations",
  "No obligation consultation",
];

export default function ContactHero() {
  const details = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
    { label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref, icon: Phone },
  ];

  return (
    <FormPageShell
      crumb="Contact"
      eyebrow="Contact WellRanked"
      title={
        <>
          Talk to <Accent>WellRanked.</Accent>
        </>
      }
      intro={
        <p>
          Whether you need a better website, stronger Google visibility, more
          reviews, regular content or a complete marketing partner, we will be
          happy to review your business and recommend the best next step.
        </p>
      }
      formTitle="Send us a message"
      form={<LeadConnectorForm />}
      aside={
        <>
          <ul className="flex flex-wrap gap-2">
            {promises.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink"
              >
                <Check size={14} className="text-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {details.map(({ label, value, href, icon: Icon }) => (
              <div key={label} className="group flex items-center gap-5 py-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={href}
                      className="font-display text-xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-brand"
                    >
                      {value}
                    </a>
                  </dd>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-5 py-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Location
                </dt>
                <dd className="mt-1 leading-relaxed text-ink">
                  <address className="not-italic">{contact.addressInline}</address>
                </dd>
              </div>
            </div>
          </dl>
        </>
      }
    />
  );
}
