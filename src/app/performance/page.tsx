import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { CustomScopeCTA } from "@/components/shared/custom-scope-cta";
import {
  DataSourcesSyncMockup,
  ContentTaggingMockup,
  PostSelectionMockup,
  CommunityLeaderboardMockup,
} from "@/components/performance/performance-mockups";

export const metadata: Metadata = {
  title: "Performance — Performance Intelligence",
  description:
    "More than a monitoring dashboard. An intelligence board you can work inside — unified channels, custom tagging, campaign selection, and community relevance.",
  openGraph: {
    title: "Performance | Kepiai",
    description:
      "More than a monitoring dashboard. An intelligence board you can work inside — unified channels, custom tagging, campaign selection, and community relevance.",
    url: "https://kepiai.com/performance",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function PerformancePage() {
  return (
    <div className="bg-paper min-h-screen">
      {/* Intro Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-container mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
                Performance
              </p>
              <h1 className="font-sora font-extrabold text-navy text-[36px] md:text-[48px] leading-[1.1]">
                More than a monitoring dashboard. An intelligence board you can work inside.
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
                Everything pulled in, tidy already.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Verified APIs from your social channels, your preferred tools, or your own raw data. It arrives connected and cleaned, before anyone has to touch a spreadsheet.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <DataSourcesSyncMockup />
            </Reveal>
          </div>

          {/* Point 2: Mockup / Text */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal className="order-2 md:order-1" delay={0.1}>
              <ContentTaggingMockup />
            </Reveal>
            <Reveal className="order-1 md:order-2">
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Your content, labelled your way.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Tag content pillars or build custom tagging inside kepiai, so analysis follows how your brand actually plans content, not how a platform files it.
              </p>
            </Reveal>
          </div>

          {/* Point 3: Text / Mockup */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal>
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Analysis beyond the timeline.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Select the exact posts that belong to a campaign and measure only those, instead of whatever happened to fall inside a date range.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <PostSelectionMockup />
            </Reveal>
          </div>

          {/* Point 4: Mockup / Text */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal className="order-2 md:order-1" delay={0.1}>
              <CommunityLeaderboardMockup />
            </Reveal>
            <Reveal className="order-1 md:order-2">
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Know the people, not just the numbers.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Growth, comments, interactions and top contributors sit alongside performance data, so the people show up in the same view as the results.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Shared Closing Section */}
      <CustomScopeCTA />
    </div>
  );
}
