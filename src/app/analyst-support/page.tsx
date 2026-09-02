import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { CustomScopeCTA } from "@/components/shared/custom-scope-cta";
import {
  NamedAnalystMockup,
  EmbeddedAnalysisMockup,
  OngoingCadenceMockup,
} from "@/components/analyst-support/analyst-mockups";

export const metadata: Metadata = {
  title: "Analyst Support — Dedicated Social Media Intelligence",
  description:
    "More than a support ticket. A named digital analyst working inside your data, writing enriched insights straight into your reports and partnering with your team.",
  openGraph: {
    title: "Analyst Support | Kepiai",
    description:
      "More than a support ticket. A named digital analyst working inside your data, writing enriched insights straight into your reports and partnering with your team.",
    url: "https://kepiai.com/analyst-support",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function AnalystSupportPage() {
  return (
    <div className="bg-paper min-h-screen">
      {/* Intro Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-container mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
                Analyst Support
              </p>
              <h1 className="font-sora font-extrabold text-navy text-[36px] md:text-[48px] leading-[1.1]">
                More than a support ticket. A named analyst working inside your data.
              </h1>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Point Rows */}
      <section className="pb-24 md:pb-32 space-y-20 md:space-y-28">
        <div className="max-w-container mx-auto px-6 md:px-10 space-y-20 md:space-y-28">
          {/* Point 1: Text / Mockup */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal>
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                A named analyst, not a queue.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                One analyst assigned to your account, not a rotating queue. They learn your category, your history, and the questions your team actually asks — before they ever open your dashboard.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <NamedAnalystMockup />
            </Reveal>
          </div>

          {/* Point 2: Mockup / Text */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal className="order-2 md:order-1" delay={0.1}>
              <EmbeddedAnalysisMockup />
            </Reveal>
            <Reveal className="order-1 md:order-2">
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Analysis written into the report, not bolted on.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Their read on what changed lands directly inside your Report output, not as a separate memo you have to reconcile. One document, one story, written by someone who knows the account.
              </p>
            </Reveal>
          </div>

          {/* Point 3: Text / Mockup */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal>
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Ongoing research, not a one-off.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Regular sessions with your team, and research that continues between them — as your questions change, the analysis keeps pace instead of resetting with every new brief.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <OngoingCadenceMockup />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Shared Closing Section */}
      <CustomScopeCTA />
    </div>
  );
}
