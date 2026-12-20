import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function RoastLedgerSection() {
  const { dict } = useLanguage();
  const h = dict.home;

  return (
    <section className="bg-espresso text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-espresso-border pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {h.ledgerTitle}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-white/70">
              {h.ledgerSubtitle}
            </p>
          </div>
          <span className="text-xs font-medium text-accent-light">
            {h.eyebrow}
          </span>
        </div>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-espresso-border text-xs text-white/55">
                <th className="py-3.5 pe-4 text-start font-medium">
                  {h.ledgerCols.lot}
                </th>
                <th className="px-4 py-3.5 text-start font-medium">
                  {h.ledgerCols.process}
                </th>
                <th className="px-4 py-3.5 text-start font-medium">
                  {h.ledgerCols.elevation}
                </th>
                <th className="px-4 py-3.5 text-start font-medium">
                  {h.ledgerCols.notes}
                </th>
                <th className="py-3.5 ps-4 text-end font-medium">
                  {h.ledgerCols.day}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso-border/80">
              {h.ledgerRows.map((row) => (
                <tr key={row.lot} className="transition-colors hover:bg-espresso-soft/60">
                  <td className="py-4 pe-4 font-serif text-base font-medium text-white">
                    {row.lot}
                  </td>
                  <td className="px-4 py-4 text-white/80">{row.process}</td>
                  <td className="px-4 py-4 text-white/80 tabular-nums">
                    {row.elevation}
                  </td>
                  <td className="px-4 py-4 text-white/80">{row.notes}</td>
                  <td className="py-4 ps-4 text-end font-medium text-accent-light">
                    {row.day}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
