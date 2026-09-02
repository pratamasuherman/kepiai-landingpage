import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us — Our Story",
  description:
    "The story behind Kepiai — built by strategists, analysts, and data engineers for 2 a.m., so nobody has to be there again.",
  openGraph: {
    title: "About Us | Kepiai",
    description:
      "The story behind Kepiai — built by strategists, analysts, and data engineers for 2 a.m., so nobody has to be there again.",
    url: "https://kepiai.com/about",
    siteName: "Kepiai",
    type: "website",
    locale: "id_ID",
  },
};

export default function AboutPage() {
  const credentials = [
    {
      title: "Strategy",
      description:
        "Brand, communication and campaign planning for national and regional brands.",
    },
    {
      title: "Analytics",
      description:
        "Social, content and campaign measurement run as a daily practice, not a side task.",
    },
    {
      title: "Data engineering",
      description:
        "Verified API pipelines, data harmonisation and platform architecture.",
    },
    {
      title: "Categories",
      description:
        "Banking, telco, FMCG, e-commerce, automotive, entertainment.",
    },
  ];

  return (
    <div className="bg-paper min-h-screen">
      {/* Section 1 — "Our story" (Light) */}
      <section id="story" className="pt-32 pb-12 md:pt-40 md:pb-16 bg-paper">
        <div className="max-w-container mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
                Our story
              </p>
              <h1 className="font-sora font-extrabold text-navy text-[26px] sm:text-[32px] md:text-[38px] leading-[1.2] mb-8">
                &ldquo;The report was due at nine. It was 2 a.m., and we still hadn&apos;t started thinking.&rdquo;
              </h1>
              <p className="text-ink/75 text-[16px] md:text-[18px] leading-relaxed mb-6">
                That was most of the job. Pulling numbers out of four platforms,
                forcing them into one sheet, checking them twice, building the
                deck. By the time any of it was ready to look at, there was no
                time left to look at it properly.
              </p>
              <p className="text-ink/75 text-[16px] md:text-[18px] leading-relaxed">
                So we built the thing that does the assembling, and kept the
                people who know how to read it. That is Kepiai.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2 — "Who's behind it" (Light, tighter top padding) */}
      <section className="pt-4 md:pt-6 pb-24 md:pb-32 bg-paper">
        <div className="max-w-container mx-auto px-6 md:px-10">
          <Reveal>
            <p className="font-mono text-indigo text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
              Who&apos;s behind it
            </p>
            <h2 className="font-sora font-extrabold text-navy text-[28px] md:text-[36px] leading-[1.15] mb-6">
              Analysts, strategists and engineers in the same product.
            </h2>
            <p className="text-ink/75 text-[16px] leading-relaxed mb-6 max-w-3xl">
              Kepiai is built by strategists, analysts and data engineers who
              have spent years inside client work. Digital banking, telco, FMCG,
              e-commerce, automotive, entertainment and marketplaces. We have run
              the analytics, written the reports, sat in the meetings and defended
              the numbers.
            </p>
            <p className="text-ink/75 text-[16px] leading-relaxed mb-12 max-w-3xl">
              Our analysts came from agency floors, so they know a business
              question when they hear one. Our engineers built the data
              infrastructure behind it, so the pipes hold when the data gets messy.
              Both sides sit in the same product, which is why Kepiai does not feel
              like software written by people who have never had to present it.
            </p>
          </Reveal>

          {/* Credentials Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {credentials.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="bg-white p-6 rounded-2xl border border-peri/20 border-t-4 border-t-indigo h-full flex flex-col justify-start">
                  <h3 className="font-sora font-bold text-navy text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-ink/70 text-[14px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <p className="font-mono text-ink/60 text-[11px] tracking-[0.04em]">
              Client logos available on request. Several engagements run under
              white-label agreements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 3 — "The Name" (Dark) */}
      <section className="dark-surface py-28 md:py-36 relative overflow-hidden text-center">
        <div className="grain" aria-hidden="true" />
        <Image
          src="/capybara-mark.png"
          alt=""
          width={802}
          height={630}
          className="capy-still opacity-10"
        />

        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <Reveal>
            <p className="font-mono text-cyan text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
              The name
            </p>
            <h2 className="font-sora font-extrabold text-paper text-[30px] md:text-[40px] leading-[1.15] mb-6">
              KPI is the acronym our market loses sleep over.
            </h2>
            <p className="text-paper/80 text-[16px] md:text-[18px] leading-relaxed mb-14">
              We put a capybara beside it because it sits perfectly still while
              the river moves around it. Not oblivious. Unthreatened.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-sora font-extrabold text-mint text-[28px] sm:text-[36px] md:text-[44px] leading-[1.15] tracking-tight">
              &ldquo;Chill. We&apos;ve got the metrics.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 4 — "Questions about kepiai?" (Light, centered) */}
      <section className="bg-white py-28 md:py-36 text-center border-t border-peri/15">
        <div className="max-w-2xl mx-auto px-6">
          <Reveal>
            <h2 className="font-sora font-extrabold text-navy text-[32px] md:text-[44px] leading-[1.15] mb-6">
              Questions about kepiai?
            </h2>
            <p className="text-ink/75 text-[16px] md:text-[18px] leading-relaxed mb-10">
              Comparing plans, curious about a feature, or ready to start. We are
              around.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="mailto:halo@kepiai.co" variant="primary">
                halo@kepiai.co
              </Button>
              <Button
                href="https://instagram.com/kepiai"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline-light"
              >
                @kepiai
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
