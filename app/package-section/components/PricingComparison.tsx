"use client";

import { Fragment, useState } from "react";
import { Check, Minus } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import { comparisonGroups, growthPackages, type GrowthPackage } from "../../lib/packages";

type PackageId = GrowthPackage["id"];

function Cell({ value, label }: { value: boolean; label: string }) {
  return value ? (
    <span className="mx-auto flex size-7 items-center justify-center rounded-full bg-brand text-white">
      <Check size={14} strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">Included in {label}</span>
    </span>
  ) : (
    <span className="mx-auto flex size-7 items-center justify-center text-ink/20">
      <Minus size={16} aria-hidden="true" />
      <span className="sr-only">Not included in {label}</span>
    </span>
  );
}

export default function PricingComparison() {
  const [selected, setSelected] = useState<PackageId>("growth");
  const selectedPkg = growthPackages.find((pkg) => pkg.id === selected)!;

  return (
    <section id="compare" className="bg-paper section-y">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Compare packages"
          title="See exactly what is included."
          intro="Compare every package side-by-side and choose the level of support that best suits your business."
        />

        {/* Desktop table */}
        <Reveal card className="mt-16 hidden overflow-hidden rounded-[2rem] bg-white md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Feature comparison of WellRanked packages</caption>
            <thead>
              <tr className="border-b border-ink/10">
                <th scope="col" className="w-[40%] p-8 align-bottom text-sm font-medium text-muted">
                  Features
                </th>
                {growthPackages.map((pkg) => (
                  <th
                    scope="col"
                    key={pkg.id}
                    className={`p-8 text-center align-bottom ${pkg.featured ? "bg-ink text-white" : ""}`}
                  >
                    {pkg.featured && (
                      <span className="mb-4 inline-block rounded-full bg-sky px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink">
                        Most popular
                      </span>
                    )}
                    <span className="block font-display text-xl font-semibold tracking-[-0.02em]">
                      {pkg.shortName}
                    </span>
                    <span className="mt-2 block font-display text-4xl font-semibold tracking-[-0.04em]">
                      {pkg.price}
                    </span>
                    <span className={`text-sm ${pkg.featured ? "text-white/60" : "text-muted"}`}>
                      per month
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonGroups.map((group) => (
                <Fragment key={group.title}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={4}
                      className="bg-paper/60 px-8 pb-3 pt-8 text-xs font-semibold uppercase tracking-[0.18em] text-brand"
                    >
                      {group.title}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature} className="border-b border-ink/6 transition-colors hover:bg-paper/50">
                      <th scope="row" className="px-8 py-4 font-normal text-ink">
                        {row.feature}
                      </th>
                      <td className="py-4">
                        <Cell value={row.essential} label="Essential" />
                      </td>
                      <td className="bg-mist/60 py-4">
                        <Cell value={row.growth} label="Growth Partner" />
                      </td>
                      <td className="py-4">
                        <Cell value={row.accelerator} label="Accelerator" />
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile: choose a package, see its checklist */}
        <div className="mt-12 md:hidden">
          <div role="tablist" aria-label="Choose a package" className="grid grid-cols-3 gap-1 rounded-full bg-white p-1">
            {growthPackages.map((pkg) => (
              <button
                key={pkg.id}
                role="tab"
                type="button"
                aria-selected={selected === pkg.id}
                aria-controls="compare-panel"
                onClick={() => setSelected(pkg.id)}
                className={`rounded-full px-2 py-2.5 text-sm font-semibold transition-colors ${
                  selected === pkg.id ? "bg-ink text-white" : "text-ink"
                }`}
              >
                {pkg.shortName === "Growth Partner" ? "Growth" : pkg.shortName}
              </button>
            ))}
          </div>

          <div id="compare-panel" role="tabpanel" className="mt-4 rounded-[1.75rem] bg-white p-6">
            <p className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-ink">
                {selectedPkg.price}
              </span>
              <span className="text-muted">/ month</span>
            </p>
            {comparisonGroups.map((group) => (
              <div key={group.title} className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  {group.title}
                </p>
                <ul className="mt-2">
                  {group.rows.map((row) => {
                    const included = row[selected];
                    return (
                      <li
                        key={row.feature}
                        className={`flex items-center justify-between gap-4 border-b border-ink/6 py-3 text-[0.95rem] ${included ? "text-ink" : "text-ink/35"}`}
                      >
                        {row.feature}
                        {included ? (
                          <Check size={16} strokeWidth={3} className="shrink-0 text-brand" aria-label="Included" />
                        ) : (
                          <Minus size={16} className="shrink-0" aria-label="Not included" />
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
