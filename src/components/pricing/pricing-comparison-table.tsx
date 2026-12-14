import React from "react";
import { COMPARISON_TABLE_DATA } from "@/data/pricing";
import { Reveal } from "@/components/reveal";

export function PricingComparisonTable() {
  return (
    <section className="mb-20 pt-8" data-track-view="comparison_table_view">
      <Reveal className="mb-10">
        <h2 className="font-sora font-extrabold text-navy text-2xl md:text-3xl">
          Compare the plans
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="border border-peri/20 rounded-3xl bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-peri/20 bg-paper/60">
                  <th className="p-5 font-mono text-[11px] font-bold text-indigo uppercase tracking-wider w-[34%]">
                    Capability
                  </th>
                  <th className="p-5 font-sora font-bold text-navy text-base w-[22%]">
                    Basic
                  </th>
                  <th className="p-5 font-sora font-bold text-navy text-base w-[22%] bg-indigo/5">
                    Pro
                  </th>
                  <th className="p-5 font-sora font-bold text-navy text-base w-[22%]">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-peri/15 text-[13px] text-ink/85">
                {COMPARISON_TABLE_DATA.map((section) => (
                  <React.Fragment key={section.category}>
                    {/* Category Header Row */}
                    <tr className="bg-paper/80">
                      <td
                        colSpan={4}
                        className="py-3 px-5 font-sora font-bold text-navy text-sm uppercase tracking-wider"
                      >
                        {section.category}
                      </td>
                    </tr>

                    {/* Section Data Rows */}
                    {section.rows.map((row, idx) => (
                      <tr
                        key={row.capability}
                        className="hover:bg-paper/30 transition-colors"
                      >
                        {/* Capability column */}
                        <td className="p-4 md:p-5 font-medium text-ink">
                          {row.capability}
                        </td>

                        {/* Basic column */}
                        <td className="p-4 md:p-5 text-ink/75">
                          {row.basic}
                        </td>

                        {/* Pro column */}
                        <td className="p-4 md:p-5 text-ink/90 font-medium bg-indigo/5">
                          {row.pro}
                        </td>

                        {/* Enterprise column: Merged cell or individual row cell */}
                        {section.mergedEnterpriseNote ? (
                          idx === 0 && (
                            <td
                              rowSpan={section.rows.length}
                              className="p-5 text-ink/75 text-[12px] leading-relaxed bg-paper/40 align-middle border-l border-peri/15"
                            >
                              <div className="p-4 rounded-xl bg-white border border-peri/20">
                                <span className="font-mono text-indigo text-[10px] font-bold uppercase tracking-wider block mb-1">
                                  Enterprise Scope
                                </span>
                                {section.mergedEnterpriseNote}
                              </div>
                            </td>
                          )
                        ) : (
                          <td className="p-4 md:p-5 text-ink/75">
                            {row.enterprise}
                          </td>
                        )}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
