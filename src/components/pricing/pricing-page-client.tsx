"use client";

import React, { useState } from "react";
import {
  BillingPeriod,
  Currency,
  PlanAddonState,
  pricingHeader,
} from "@/data/pricing";
import { Reveal } from "@/components/reveal";
import { track } from "@/lib/analytics";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { PricingComparisonTable } from "@/components/pricing/pricing-comparison-table";
import { PricingFAQ } from "@/components/pricing/pricing-faq";
import { PricingClosingCTA } from "@/components/pricing/pricing-closing-cta";

export function PricingPageClient() {
  const [billing, setBilling] = useState<BillingPeriod>("annual");
  const [currency, setCurrency] = useState<Currency>("idr");

  const [basicAddons, setBasicAddons] = useState<PlanAddonState>({
    analystSupport: false,
    communityIntelligence: false,
  });

  const [proAddons, setProAddons] = useState<PlanAddonState>({
    analystSupport: false,
    communityIntelligence: false,
  });

  return (
    <div className="bg-paper min-h-screen pt-32 md:pt-40">
      <div className="max-w-container mx-auto px-6 md:px-10">
        {/* Intro Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal>
            <p className="font-mono text-indigo text-[11px] tracking-[0.08em] uppercase mb-4 font-semibold">
              {pricingHeader.eyebrow}
            </p>
            <h1 className="font-sora font-extrabold text-navy text-[36px] sm:text-[44px] md:text-[50px] leading-[1.1] mb-5">
              {pricingHeader.title}
            </h1>
            <p className="text-ink/75 text-[16px] md:text-[18px] leading-relaxed">
              {pricingHeader.lead}
            </p>
          </Reveal>
        </div>

        {/* Controls: Billing Period & Currency Toggles */}
        <Reveal className="mb-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-peri/20">
            {/* Billing Period Toggle */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-ink/70 font-semibold uppercase tracking-wider">
                Billing:
              </span>
              <div className="inline-flex p-1 rounded-2xl bg-white border border-peri/25 shadow-sm">
                <button
                  type="button"
                  onClick={() => { setBilling("monthly"); track("pricing_billing_toggle", { billing_period: "monthly" }); }}
                  className={`py-2 px-4 rounded-xl text-xs font-sora font-bold transition-all ${
                    billing === "monthly"
                      ? "bg-navy text-white shadow-sm"
                      : "text-ink/70 hover:text-navy"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => { setBilling("annual"); track("pricing_billing_toggle", { billing_period: "annual" }); }}
                  className={`py-2 px-4 rounded-xl text-xs font-sora font-bold transition-all flex items-center gap-2 ${
                    billing === "annual"
                      ? "bg-navy text-white shadow-sm"
                      : "text-ink/70 hover:text-navy"
                  }`}
                >
                  <span>Annual</span>
                  <span
                    className={`font-mono text-[9px] uppercase px-2 py-0.5 rounded-full font-bold transition-colors ${
                      billing === "annual"
                        ? "bg-mint text-navy"
                        : "bg-mint/20 text-navy"
                    }`}
                  >
                    Save up to 30%
                  </span>
                </button>
              </div>
            </div>

            {/* Currency Toggle */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-ink/70 font-semibold uppercase tracking-wider">
                Currency:
              </span>
              <div className="inline-flex p-1 rounded-2xl bg-white border border-peri/25 shadow-sm">
                <button
                  type="button"
                  onClick={() => { setCurrency("idr"); track("pricing_currency_toggle", { display_currency: "idr" }); }}
                  className={`py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
                    currency === "idr"
                      ? "bg-navy text-white shadow-sm"
                      : "text-ink/70 hover:text-navy"
                  }`}
                >
                  IDR
                </button>
                <button
                  type="button"
                  onClick={() => { setCurrency("usd"); track("pricing_currency_toggle", { display_currency: "usd" }); }}
                  className={`py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
                    currency === "usd"
                      ? "bg-navy text-white shadow-sm"
                      : "text-ink/70 hover:text-navy"
                  }`}
                >
                  USD
                </button>
              </div>
            </div>
          </div>

          {/* Rate note below both toggles */}
          <p className="font-mono text-[11px] text-ink/65 tracking-wide mt-3">
            {billing === "annual"
              ? "Priced per owned brand account · Annual pricing requires a minimum term of 12 months"
              : "Priced per owned brand account · Monthly pricing, no minimum term"}
          </p>
        </Reveal>

        {/* 3 Plan Cards + Free Onboarding Bar + Footnotes */}
        <PricingCards
          billing={billing}
          currency={currency}
          basicAddons={basicAddons}
          setBasicAddons={setBasicAddons}
          proAddons={proAddons}
          setProAddons={setProAddons}
        />

        {/* Comparison Table */}
        <PricingComparisonTable />

        {/* Repositioned FAQ Section (Sits between Comparison Table and Dark Closing CTA) */}
        <PricingFAQ />
      </div>

      {/* New Dark Closing CTA Section */}
      <PricingClosingCTA />
    </div>
  );
}
