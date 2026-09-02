import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { CustomScopeCTA } from "@/components/shared/custom-scope-cta";
import {
  ReportBuildMockup,
  SlideAnalysisMockup,
  TemplateStructureMockup,
} from "@/components/report/report-mockups";

export const metadata: Metadata = {
  title: "Report — Report Generator",
  description:
    "From dashboard to deck, automatically. Structured, presentation-ready reports generated straight from your data, with AI analysis on every slide and editable exports.",
  openGraph: {
    title: "Report | Kepiai",
    description:
      "From dashboard to deck, automatically. Structured, presentation-ready reports generated straight from your data, with AI analysis on every slide and editable exports.",
    url: "https://kepiai.com/report",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function ReportPage() {
  return (
    <div className="bg-paper min-h-screen">
      {/* Intro Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-container mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
                Report
              </p>
              <h1 className="font-sora font-extrabold text-navy text-[36px] md:text-[48px] leading-[1.1]">
                From dashboard to deck, automatically. Shaped however you need it.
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
                Reports that build themselves.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Structured, presentation-ready reports generated straight from your data. Performance, content, audience, campaign and competitor analysis all move across in one go.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ReportBuildMockup />
            </Reveal>
          </div>

          {/* Point 2: Mockup / Text */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal className="order-2 md:order-1" delay={0.1}>
              <SlideAnalysisMockup />
            </Reveal>
            <Reveal className="order-1 md:order-2">
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                AI-powered analysis on every slide.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                It sits beside each slide to explain what changed and surface the key signals, so the first layer of interpretation is done before an analyst goes deeper.
              </p>
            </Reveal>
          </div>

          {/* Point 3: Text / Mockup */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <Reveal>
              <h2 className="font-sora font-bold text-ink text-2xl md:text-[30px] mb-4 leading-snug">
                Your template, your structure.
              </h2>
              <p className="text-ink/70 text-[16px] leading-relaxed">
                Your layout, your order, your metric selection. Build the report around the story your team needs, then export it fully editable.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <TemplateStructureMockup />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Shared Closing Section */}
      <CustomScopeCTA />
    </div>
  );
}
