import React from "react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function PricingClosingCTA() {
  return (
    <section className="dark-surface py-24 md:py-32 relative overflow-hidden -mx-6 md:-mx-10 px-6 md:px-10">
      <div className="grain" aria-hidden="true" />
      <div className="max-w-container mx-auto relative z-10 text-center">
        <div className="max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-sora font-extrabold text-paper text-[30px] md:text-[42px] leading-[1.15] mb-5">
              Not sure which plan fits your team?
            </h2>
            <p className="text-paper/80 text-[16px] md:text-[18px] leading-relaxed mb-8">
              Tell us how you report today and we will show you which plan covers it,
              and what the add-ons change.
            </p>
            <Button href="mailto:halo@kepiai.co" variant="primary" data-cta-location="pricing_closing">
              Talk to us
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
