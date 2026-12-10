"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

export type FAQ = { question: string; answer: string };

export default function FAQList({
  faqs,
  defaultOpen = 0,
}: {
  faqs: FAQ[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <ul className="border-t border-ink/10">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;

        return (
          <li key={faq.question} className="border-b border-ink/10">
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-start gap-5 py-6 text-left md:gap-8 md:py-7"
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 w-7 shrink-0 text-sm tabular-nums transition-colors ${isOpen ? "text-brand" : "text-muted"}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-display text-lg font-semibold leading-snug tracking-[-0.02em] transition-colors md:text-xl ${isOpen ? "text-brand" : "text-ink group-hover:text-brand"}`}
                >
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo ${isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-ink/15 text-ink group-hover:border-ink"}`}
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pl-12 pr-10 leading-relaxed text-muted md:pl-15 md:text-lg">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
