"use client";

import React from "react";
import {
  BillingPeriod,
  Currency,
  PlanAddonState,
  PLAN_PRICING,
  USD_EXCHANGE_RATE,
  computePrice,
  resolveAddonTier,
} from "@/data/pricing";
import { track } from "@/lib/analytics";
import { Reveal } from "@/components/reveal";

interface PricingCardsProps {
  billing: BillingPeriod;
  currency: Currency;
  basicAddons: PlanAddonState;
  setBasicAddons: React.Dispatch<React.SetStateAction<PlanAddonState>>;
  proAddons: PlanAddonState;
  setProAddons: React.Dispatch<React.SetStateAction<PlanAddonState>>;
}

export function PricingCards({
  billing,
  currency,
  basicAddons,
  setBasicAddons,
  proAddons,
  setProAddons,
}: PricingCardsProps) {
  // Toggle handlers for Basic with strict interdependency
  const handleBasicAS = () => {
    track("pricing_addon_toggle", { plan_id: "basic", addon: "analyst_support", enabled: !basicAddons.analystSupport });
    setBasicAddons((prev) => {
      const nextAS = !prev.analystSupport;
      return {
        analystSupport: nextAS,
        communityIntelligence: nextAS ? prev.communityIntelligence : false,
      };
    });
  };

  const handleBasicCI = () => {
    track("pricing_addon_toggle", { plan_id: "basic", addon: "community_intelligence", enabled: !basicAddons.communityIntelligence });
    setBasicAddons((prev) => {
      const nextCI = !prev.communityIntelligence;
      return {
        analystSupport: nextCI ? true : prev.analystSupport,
        communityIntelligence: nextCI,
      };
    });
  };

  // Toggle handlers for Pro with strict interdependency
  const handleProAS = () => {
    track("pricing_addon_toggle", { plan_id: "pro", addon: "analyst_support", enabled: !proAddons.analystSupport });
    setProAddons((prev) => {
      const nextAS = !prev.analystSupport;
      return {
        analystSupport: nextAS,
        communityIntelligence: nextAS ? prev.communityIntelligence : false,
      };
    });
  };

  const handleProCI = () => {
    track("pricing_addon_toggle", { plan_id: "pro", addon: "community_intelligence", enabled: !proAddons.communityIntelligence });
    setProAddons((prev) => {
      const nextCI = !prev.communityIntelligence;
      return {
        analystSupport: nextCI ? true : prev.analystSupport,
        communityIntelligence: nextCI,
      };
    });
  };

  const basicPrice = computePrice("basic", basicAddons, billing, currency);
  const proPrice = computePrice("pro", proAddons, billing, currency);
  const priceKey = billing === "annual" ? "annualPerMonthIdr" : "monthlyIdr";
  const basicTier = resolveAddonTier(basicAddons);
  const proTier = resolveAddonTier(proAddons);

  return (
    <div className="mb-20">
      {/* 3 Plan Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
        {/* Card 1: Basic */}
        <Reveal className="h-full">
          <div className="bg-white border border-peri/25 rounded-3xl p-7 md:p-8 flex flex-col justify-between h-full shadow-sm hover:border-peri/40 transition-colors">
            <div>
              {/* Header */}
              <div className="mb-6">
                <h3 className="font-sora font-extrabold text-navy text-2xl mb-2">
                  Basic
                </h3>
                <p className="text-ink/75 text-[14px] leading-relaxed min-h-[42px]">
                  One platform, one seat. Everything you need to stop assembling
                  reports by hand.
                </p>
              </div>

              {/* Price Area */}
              <div className="mb-6 pb-6 border-b border-peri/15">
                {billing === "annual" && basicPrice.monthlyStrikethrough && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-ink/50 text-[13px] line-through font-mono">
                      {basicPrice.monthlyStrikethrough}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase bg-mint/20 text-navy px-2 py-0.5 rounded-full">
                      Save {basicPrice.savingsPercent}%
                    </span>
                  </div>
                )}

                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-sora font-extrabold text-navy text-3xl md:text-4xl tracking-tight">
                    {basicPrice.displayPrice}
                  </span>
                  <span className="font-mono text-ink/65 text-[12px] uppercase">
                    /mo
                  </span>
                </div>

                <p className="font-mono text-ink/60 text-[11px] uppercase tracking-wide mb-2">
                  per owned brand account, {billing === "annual" ? "billed annually" : "billed monthly"}
                </p>

                {billing === "annual" && basicPrice.annualTotalText && (
                  <p className="font-mono text-indigo text-[11px] font-semibold">
                    {basicPrice.annualTotalText}
                  </p>
                )}
              </div>

              {/* Add-on Toggles */}
              <div className="space-y-4 mb-8">
                <p className="font-mono text-indigo text-[10px] uppercase font-bold tracking-wider">
                  Available Add-ons
                </p>

                {/* Analyst Support Toggle */}
                <div
                  onClick={handleBasicAS}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    basicAddons.analystSupport
                      ? "bg-indigo/5 border-indigo/40"
                      : "bg-paper/60 border-peri/15 hover:border-peri/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-sora font-bold text-navy text-[13px]">
                      Analyst Support
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={basicAddons.analystSupport}
                      aria-label="Toggle Analyst Support for Basic"
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo ${
                        basicAddons.analystSupport ? "bg-indigo" : "bg-peri/30"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          basicAddons.analystSupport ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-ink/70 text-[12px] leading-relaxed">
                    A named analyst works inside your data and writes the enriched
                    analysis into your report. Report template customisation is
                    included.
                  </p>
                </div>

                {/* Community Intelligence Toggle */}
                <div
                  onClick={handleBasicCI}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    basicAddons.communityIntelligence
                      ? "bg-mint/10 border-mint/50"
                      : "bg-paper/60 border-peri/15 hover:border-peri/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-sora font-bold text-navy text-[13px]">
                      Community Intelligence
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={basicAddons.communityIntelligence}
                      aria-label="Toggle Community Intelligence for Basic"
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-mint ${
                        basicAddons.communityIntelligence ? "bg-mint" : "bg-peri/30"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          basicAddons.communityIntelligence ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-ink/70 text-[12px] leading-relaxed">
                    Comment relevance, community engagement, top contributors,
                    commenter leaderboard and UGC tracker. Includes Analyst
                    Support.
                  </p>
                </div>
              </div>

              {/* Inclusions */}
              <div className="mb-8 pt-4 border-t border-peri/15">
                <p className="font-mono text-ink/65 text-[10px] uppercase font-bold tracking-wider mb-3">
                  Every Basic plan includes:
                </p>
                <ul className="space-y-2.5 text-[13px] text-ink/80">
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>1 platform of your choice (Instagram, Facebook, or TikTok)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 30 owned posts per reporting period</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 3 competitor brands, 60 competitor posts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>60 days historical crawlback</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>1 saved report template</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>1 team member</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Button with price inside */}
            <a
              href="mailto:halo@kepiai.co?subject=kepiai%20Basic"
              data-cta-location="pricing_basic"
              data-plan="basic"
              data-billing={billing}
              data-addon-tier={basicTier}
              data-currency={currency}
              data-value={PLAN_PRICING.basic[basicTier][priceKey]}
              className="w-full bg-navy hover:bg-navy/90 text-white rounded-2xl py-3 px-4 text-center flex flex-col items-center justify-center transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo"
            >
              <span className="font-sora font-bold text-[15px]">Get Started</span>
              <span className="font-mono text-[11px] text-paper/75 tracking-tight mt-0.5">
                {basicPrice.buttonSubtext}
              </span>
            </a>
          </div>
        </Reveal>

        {/* Card 2: Pro (Featured/Highlighted) */}
        <Reveal className="h-full" delay={0.08}>
          <div className="bg-white border-2 border-indigo rounded-3xl p-7 md:p-8 flex flex-col justify-between h-full shadow-xl relative">
            {/* "Most popular" badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider bg-indigo text-white px-3.5 py-1 rounded-full shadow-sm">
                Most popular
              </span>
            </div>

            <div>
              {/* Header */}
              <div className="mb-6 pt-1">
                <h3 className="font-sora font-extrabold text-navy text-2xl mb-2">
                  Pro
                </h3>
                <p className="text-ink/75 text-[14px] leading-relaxed min-h-[42px]">
                  All three platforms, wider competitor tracking and templates
                  built around your team.
                </p>
              </div>

              {/* Price Area */}
              <div className="mb-6 pb-6 border-b border-peri/15">
                {billing === "annual" && proPrice.monthlyStrikethrough && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-ink/50 text-[13px] line-through font-mono">
                      {proPrice.monthlyStrikethrough}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase bg-mint/20 text-navy px-2 py-0.5 rounded-full">
                      Save {proPrice.savingsPercent}%
                    </span>
                  </div>
                )}

                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-sora font-extrabold text-navy text-3xl md:text-4xl tracking-tight">
                    {proPrice.displayPrice}
                  </span>
                  <span className="font-mono text-ink/65 text-[12px] uppercase">
                    /mo
                  </span>
                </div>

                <p className="font-mono text-ink/60 text-[11px] uppercase tracking-wide mb-2">
                  per owned brand account, {billing === "annual" ? "billed annually" : "billed monthly"}
                </p>

                {billing === "annual" && proPrice.annualTotalText && (
                  <p className="font-mono text-indigo text-[11px] font-semibold">
                    {proPrice.annualTotalText}
                  </p>
                )}
              </div>

              {/* Add-on Toggles */}
              <div className="space-y-4 mb-8">
                <p className="font-mono text-indigo text-[10px] uppercase font-bold tracking-wider">
                  Available Add-ons
                </p>

                {/* Analyst Support Toggle */}
                <div
                  onClick={handleProAS}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    proAddons.analystSupport
                      ? "bg-indigo/5 border-indigo/40"
                      : "bg-paper/60 border-peri/15 hover:border-peri/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-sora font-bold text-navy text-[13px]">
                      Analyst Support
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={proAddons.analystSupport}
                      aria-label="Toggle Analyst Support for Pro"
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo ${
                        proAddons.analystSupport ? "bg-indigo" : "bg-peri/30"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          proAddons.analystSupport ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-ink/70 text-[12px] leading-relaxed">
                    A named analyst works inside your data and writes the enriched
                    analysis into your report. Report template customisation is
                    included.
                  </p>
                </div>

                {/* Community Intelligence Toggle */}
                <div
                  onClick={handleProCI}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    proAddons.communityIntelligence
                      ? "bg-mint/10 border-mint/50"
                      : "bg-paper/60 border-peri/15 hover:border-peri/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-sora font-bold text-navy text-[13px]">
                      Community Intelligence
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={proAddons.communityIntelligence}
                      aria-label="Toggle Community Intelligence for Pro"
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-mint ${
                        proAddons.communityIntelligence ? "bg-mint" : "bg-peri/30"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          proAddons.communityIntelligence ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-ink/70 text-[12px] leading-relaxed">
                    Comment relevance, community engagement, top contributors,
                    commenter leaderboard and UGC tracker. Includes Analyst
                    Support.
                  </p>
                </div>
              </div>

              {/* Inclusions */}
              <div className="mb-8 pt-4 border-t border-peri/15">
                <p className="font-mono text-ink/65 text-[10px] uppercase font-bold tracking-wider mb-3">
                  Everything in Basic, plus:
                </p>
                <ul className="space-y-2.5 text-[13px] text-ink/80">
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>All 3 platforms (Instagram, Facebook, TikTok)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 100 owned posts per reporting period</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 5 competitor brands tracked across all 3 platforms</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 200 competitor posts per period</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>90 days historical crawlback</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Up to 3 saved report templates</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>2 team members</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Button with price inside */}
            <a
              href="mailto:halo@kepiai.co?subject=kepiai%20Pro"
              data-cta-location="pricing_pro"
              data-plan="pro"
              data-billing={billing}
              data-addon-tier={proTier}
              data-currency={currency}
              data-value={PLAN_PRICING.pro[proTier][priceKey]}
              className="w-full bg-indigo hover:bg-indigo/90 text-white rounded-2xl py-3 px-4 text-center flex flex-col items-center justify-center transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
            >
              <span className="font-sora font-bold text-[15px]">Get Started</span>
              <span className="font-mono text-[11px] text-paper/85 tracking-tight mt-0.5">
                {proPrice.buttonSubtext}
              </span>
            </a>
          </div>
        </Reveal>

        {/* Card 3: Enterprise */}
        <Reveal className="h-full" delay={0.16}>
          <div className="bg-white border border-peri/25 rounded-3xl p-7 md:p-8 flex flex-col justify-between h-full shadow-sm hover:border-peri/40 transition-colors">
            <div>
              {/* Header */}
              <div className="mb-6">
                <h3 className="font-sora font-extrabold text-navy text-2xl mb-2">
                  Enterprise
                </h3>
                <p className="text-ink/75 text-[14px] leading-relaxed min-h-[42px]">
                  Scoped around how your organisation works, at the size you work at.
                </p>
              </div>

              {/* Price Area */}
              <div className="mb-6 pb-6 border-b border-peri/15">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-sora font-extrabold text-navy text-3xl md:text-4xl tracking-tight">
                    Custom
                  </span>
                </div>

                <p className="font-mono text-ink/60 text-[11px] uppercase tracking-wide mb-1">
                  Priced per owned brand account
                </p>
                <p className="font-mono text-indigo text-[11px] font-semibold">
                  Scoped with you before anything is signed.
                </p>
              </div>

              {/* Static Add-on Note (Non-interactive) */}
              <div className="mb-8">
                <div className="p-4 rounded-2xl bg-paper/80 border border-peri/20">
                  <p className="font-mono text-indigo text-[10px] uppercase font-bold tracking-wider mb-1.5">
                    Analyst Support and Community Intelligence
                  </p>
                  <p className="text-ink/75 text-[12px] leading-relaxed">
                    Both are included in scope. Analyst hours, channels and seats
                    are set with your team.
                  </p>
                </div>
              </div>

              {/* Inclusions */}
              <div className="mb-8 pt-4 border-t border-peri/15">
                <p className="font-mono text-ink/65 text-[10px] uppercase font-bold tracking-wider mb-3">
                  Everything in Pro, plus:
                </p>
                <ul className="space-y-2.5 text-[13px] text-ink/80">
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Channel count, seats and analyst involvement scoped with you</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Reporting cadence and template count sized to your teams</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-mint font-bold shrink-0 mt-0.5">✓</span>
                    <span>Custom outputs built on the same foundations</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Button (Outline style, no price inside) */}
            <a
              href="mailto:halo@kepiai.co?subject=kepiai%20Enterprise"
              data-cta-location="pricing_enterprise"
              data-plan="enterprise"
              className="w-full bg-white hover:bg-paper text-navy border border-peri/30 rounded-2xl py-3.5 px-4 text-center flex items-center justify-center font-sora font-bold text-[15px] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo"
            >
              Talk to us
            </a>
          </div>
        </Reveal>
      </div>

      {/* Free Onboarding Bar */}
      <Reveal>
        <div className="bg-white border border-peri/20 rounded-2xl p-5 md:p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-mint/15 text-navy flex items-center justify-center font-bold text-sm shrink-0">
              ✓
            </span>
            <span className="font-sora font-bold text-navy text-[14px] md:text-[15px]">
              Onboarding session: setup and template customisation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-ink/50 text-[13px] line-through font-mono">
              {currency === "idr" ? "IDR 1,000,000 per session" : `USD ${Math.round(1000000 / USD_EXCHANGE_RATE)} per session`}
            </span>
            <span className="font-mono text-[11px] font-bold uppercase bg-mint/20 text-navy px-3 py-1 rounded-full">
              Free with every plan
            </span>
          </div>
        </div>
      </Reveal>

      {/* Footnotes */}
      <Reveal delay={0.1}>
        <div className="space-y-2 text-ink/65 text-[12px] leading-relaxed max-w-4xl mx-auto text-center md:text-left">
          <p>
            Every plan is priced per owned brand account. The competitor brands you
            track sit inside your plan limits and do not need their own
            subscription. A second brand your team runs is a second subscription,
            because what Kepiai delivers is the reporting and the analyst work
            behind one brand, not a pool of connected accounts.
          </p>
          {currency === "usd" && (
            <p className="font-mono text-[11px] text-ink/70">
              USD prices are indicative, converted at IDR 19,000 to USD 1. Invoices
              are issued in IDR and the final amount follows the rate on the
              invoice date.
            </p>
          )}
        </div>
      </Reveal>
    </div>
  );
}
