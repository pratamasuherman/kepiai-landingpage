/**
 * Pricing Data Structure & Logic
 * Sourced from reference/copy-deck.md
 */

export type BillingPeriod = "monthly" | "annual";
export type Currency = "idr" | "usd";
export type PlanId = "basic" | "pro" | "enterprise";
export type AddonTier = "none" | "analyst-support" | "community-intelligence";

export interface PlanAddonState {
  analystSupport: boolean;
  communityIntelligence: boolean;
}

export const USD_EXCHANGE_RATE = 19000;

export const pricingHeader = {
  eyebrow: "Pricing",
  title: "One plan for everything it takes off your plate.",
  lead: "The tools, the exports, the hours, the night before the meeting. One plan covers all of it.",
};

/**
 * Raw price points in IDR per month, per owned brand account
 */
export const PLAN_PRICING: Record<
  "basic" | "pro",
  Record<
    AddonTier,
    {
      monthlyIdr: number;
      annualPerMonthIdr: number;
    }
  >
> = {
  basic: {
    none: {
      monthlyIdr: 3330000,
      annualPerMonthIdr: 2990000,
    },
    "analyst-support": {
      monthlyIdr: 7650000,
      annualPerMonthIdr: 6499000,
    },
    "community-intelligence": {
      monthlyIdr: 13500000,
      annualPerMonthIdr: 10500000,
    },
  },
  pro: {
    none: {
      monthlyIdr: 6350000,
      annualPerMonthIdr: 4990000,
    },
    "analyst-support": {
      monthlyIdr: 10700000,
      annualPerMonthIdr: 8499000,
    },
    "community-intelligence": {
      monthlyIdr: 17750000,
      annualPerMonthIdr: 12499000,
    },
  },
};

/**
 * Resolves current AddonTier given individual toggle states.
 * Community Intelligence implies Analyst Support.
 */
export function resolveAddonTier(state: PlanAddonState): AddonTier {
  if (state.communityIntelligence) return "community-intelligence";
  if (state.analystSupport) return "analyst-support";
  return "none";
}

export interface ComputedPrice {
  displayPrice: string;
  monthlyStrikethrough: string | null;
  savingsPercent: number | null;
  annualTotalText: string | null;
  buttonSubtext: string;
}

/**
 * Computes price presentation according to billing period, currency, and active add-ons.
 */
export function computePrice(
  plan: "basic" | "pro",
  addonState: PlanAddonState,
  billing: BillingPeriod,
  currency: Currency
): ComputedPrice {
  const tier = resolveAddonTier(addonState);
  const data = PLAN_PRICING[plan][tier];

  const monthlyIdr = data.monthlyIdr;
  const annualPerMonthIdr = data.annualPerMonthIdr;
  const annualTotalIdr = annualPerMonthIdr * 12;
  const savingsPercent = Math.round(
    ((monthlyIdr - annualPerMonthIdr) / monthlyIdr) * 100
  );

  if (currency === "idr") {
    const isAnnual = billing === "annual";
    const currentRate = isAnnual ? annualPerMonthIdr : monthlyIdr;
    const formattedCurrent = `IDR ${currentRate.toLocaleString("en-US")}`;
    const formattedMonthly = `IDR ${monthlyIdr.toLocaleString("en-US")}`;
    const formattedAnnualTotal = `IDR ${annualTotalIdr.toLocaleString("en-US")} for 12 months, per brand`;

    return {
      displayPrice: formattedCurrent,
      monthlyStrikethrough: isAnnual ? formattedMonthly : null,
      savingsPercent: isAnnual ? savingsPercent : null,
      annualTotalText: isAnnual ? formattedAnnualTotal : null,
      buttonSubtext: `${formattedCurrent}/mo per brand`,
    };
  } else {
    // USD conversion at rate 1 USD = IDR 19,000, rounded to nearest whole unit
    const monthlyUsd = Math.round(monthlyIdr / USD_EXCHANGE_RATE);
    const annualPerMonthUsd = Math.round(annualPerMonthIdr / USD_EXCHANGE_RATE);
    const annualTotalUsd = Math.round(annualTotalIdr / USD_EXCHANGE_RATE);

    const isAnnual = billing === "annual";
    const currentRate = isAnnual ? annualPerMonthUsd : monthlyUsd;
    const formattedCurrent = `USD ${currentRate.toLocaleString("en-US")}`;
    const formattedMonthly = `USD ${monthlyUsd.toLocaleString("en-US")}`;
    const formattedAnnualTotal = `USD ${annualTotalUsd.toLocaleString("en-US")} for 12 months, per brand`;

    return {
      displayPrice: formattedCurrent,
      monthlyStrikethrough: isAnnual ? formattedMonthly : null,
      savingsPercent: isAnnual ? savingsPercent : null,
      annualTotalText: isAnnual ? formattedAnnualTotal : null,
      buttonSubtext: `${formattedCurrent}/mo per brand`,
    };
  }
}

export interface ComparisonCategory {
  category: string;
  mergedEnterpriseNote?: string;
  rows: {
    capability: string;
    basic: string;
    pro: string;
    enterprise?: string;
  }[];
}

export const COMPARISON_TABLE_DATA: ComparisonCategory[] = [
  {
    category: "Performance",
    mergedEnterpriseNote:
      "Talk to us. We scope channel count, seats and analyst involvement around how your team works.",
    rows: [
      {
        capability: "Connected platforms",
        basic: "1 platform of your choice",
        pro: "All 3: Instagram, Facebook and TikTok",
      },
      {
        capability: "Owned post fetches",
        basic: "Up to 30 per period",
        pro: "Up to 100 per period",
      },
      {
        capability: "Competitor brand tracking",
        basic: "Up to 3 brands on your platform",
        pro: "Up to 5 brands across all 3 platforms",
      },
      {
        capability: "Competitor post fetches",
        basic: "Up to 60 per period",
        pro: "Up to 200 per period",
      },
      {
        capability: "Historical data crawlback",
        basic: "60 days",
        pro: "90 days",
      },
      {
        capability: "Instagram Stories performance",
        basic: "Included if Instagram is selected",
        pro: "Included",
      },
      {
        capability: "Community Intelligence",
        basic: "Optional add-on",
        pro: "Optional add-on",
      },
      {
        capability: "Community Intelligence coverage",
        basic: "Selected platform",
        pro: "All connected platforms",
      },
    ],
  },
  {
    category: "Report",
    mergedEnterpriseNote:
      "Talk to us. Reporting cadence, template count and analyst hours scale with your plan.",
    rows: [
      {
        capability: "Report automation generator",
        basic: "Included",
        pro: "Included",
      },
      {
        capability: "Saved report templates",
        basic: "1 saved template",
        pro: "Up to 3 saved templates",
      },
      {
        capability: "Report template customisation",
        basic: "Included with Analyst Support",
        pro: "Included with Analyst Support",
      },
    ],
  },
  {
    category: "Team and support",
    rows: [
      {
        capability: "Team members",
        basic: "1 user",
        pro: "2 users",
        enterprise: "Custom",
      },
      {
        capability: "Analyst Support",
        basic: "Optional add-on",
        pro: "Optional add-on",
        enterprise: "Custom",
      },
      {
        capability: "Onboarding and template setup",
        basic: "Free",
        pro: "Free",
        enterprise: "Free",
      },
    ],
  },
];

export interface PricingFAQ {
  id: string;
  question: string;
  answer: string;
}

export const pricingFaqs: PricingFAQ[] = [
  {
    id: "faq-1",
    question: "Can I change my plan or add-ons later?",
    answer:
      "Yes. You can upgrade, downgrade, or adjust your active add-ons at the start of any billing cycle directly from your account settings.",
  },
  {
    id: "faq-2",
    question: "What channels and platforms are supported?",
    answer:
      "Kepiai connects with official Instagram, TikTok, and Facebook APIs. Custom data pipelines and additional connectors can be scoped under Enterprise.",
  },
  {
    id: "faq-3",
    question: "How does Analyst Support work?",
    answer:
      "A dedicated, named digital analyst learns your business questions and writes enriched qualitative commentary directly into your report decks, partnering alongside your team in regular working sessions.",
  },
  {
    id: "faq-4",
    question: "Is there a free trial or onboarding demo available?",
    answer:
      "We provide full walkthrough demos for teams evaluating plans. Free setup and template customisation are included with every plan.",
  },
];
