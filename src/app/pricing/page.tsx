import type { Metadata } from "next";
import { pricingHeader } from "@/data/pricing";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { PricingMatrixDesktop } from "@/components/pricing/pricing-matrix-desktop";
import { PricingMatrixTablet } from "@/components/pricing/pricing-matrix-tablet";
import { PricingMatrixMobile } from "@/components/pricing/pricing-matrix-mobile";
import { PricingFAQ } from "@/components/pricing/pricing-faq";

export const metadata: Metadata = {
  title: "Pricing — Simple plans. Add only what you need.",
  description:
    "Every plan includes Performance and Report. Pick your plan, then add what your team needs. Onboarding and template setup are free with every plan.",
  openGraph: {
    title: "Pricing | Kepiai",
    description:
      "Every plan includes Performance and Report. Pick your plan, then add what your team needs. Onboarding and template setup are free with every plan.",
    url: "https://kepiai.com/pricing",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function PricingPage() {
  return (
    <div className="bg-paper min-h-screen pt-32 pb-24 md:pt-36">
      <div className="max-w-container mx-auto px-6 md:px-10">
        {/* Header block */}
        <div className="max-w-2xl mb-12 md:mb-16">
          <Reveal>
            <p className="font-mono text-indigo text-[11px] tracking-[0.08em] uppercase mb-4 font-semibold">
              {pricingHeader.eyebrow}
            </p>
            <h1 className="font-sora font-extrabold text-navy text-[36px] md:text-[48px] leading-[1.1] mb-5">
              {pricingHeader.title}
            </h1>
            <p className="text-ink/70 text-[16px] md:text-[17px] leading-relaxed mb-8">
              {pricingHeader.subhead}
            </p>
            <Button href="mailto:halo@kepiai.co" variant="primary">
              Talk to us
            </Button>
          </Reveal>
        </div>

        {/* 3 Responsive Matrix Modes */}
        <Reveal>
          {/* Mode 1: Desktop (≥1024px) */}
          <PricingMatrixDesktop />

          {/* Mode 2: Tablet (768–1023px) */}
          <PricingMatrixTablet />

          {/* Mode 3: Mobile (<768px) */}
          <PricingMatrixMobile />
        </Reveal>

        {/* FAQ Section */}
        <PricingFAQ />
      </div>
    </div>
  );
}
