"use client";

import { useRef } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { Reveal } from "@/components/reveal";
import {
  LineDraw,
  GrowBars,
  SkeletonBuild,
  BadgeFade,
  useCountUp,
} from "@/components/mockup";

function PerformanceChartVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const scoreCount = useCountUp(92, isInView);
  const pillarsCount = useCountUp(6, isInView);
  const retentionCount = useCountUp(18, isInView);

  const bars = [
    { height: "40%", bg: "bg-peri/40", delay: 0.05 },
    { height: "65%", bg: "bg-peri/40", delay: 0.15 },
    { height: "50%", bg: "bg-cyan/70", delay: 0.25 },
    { height: "90%", bg: "bg-mint", delay: 0.35 },
    { height: "30%", bg: "bg-peri/40", delay: 0.45 },
  ];

  return (
    <div
      ref={containerRef}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase">
          Performance overview
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* SVG Line Chart */}
      <LineDraw
        points="0,78 55,64 110,68 165,38 220,44 300,14"
        stroke="url(#lineGrad)"
        strokeWidth={3}
        duration={1.3}
        delay={0.15}
        isInView={isInView}
        gradient={{
          id: "lineGrad",
          from: "var(--cyan, #3BC2D8)",
          to: "var(--mint, #4DBE9E)",
        }}
      />

      {/* Stat Count-up Blocks */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="font-sora font-bold text-navy text-xl">{scoreCount}</p>
          <p className="font-mono text-ink/70 text-[9px] mt-1 tracking-[0.08em] uppercase">
            Engagement score
          </p>
        </div>
        <div>
          <p className="font-sora font-bold text-navy text-xl">{pillarsCount}</p>
          <p className="font-mono text-ink/70 text-[9px] mt-1 tracking-[0.08em] uppercase">
            Content pillars
          </p>
        </div>
        <div>
          <p className="font-sora font-bold text-navy text-xl">+{retentionCount}%</p>
          <p className="font-mono text-ink/70 text-[9px] mt-1 tracking-[0.08em] uppercase">
            Retention lift
          </p>
        </div>
      </div>

      {/* 5 Growth Bars */}
      <GrowBars bars={bars} isInView={isInView} duration={0.7} />
    </div>
  );
}

function ReportMockVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const skeletonLines = [
    { className: "h-3 rounded-full bg-navy/80 w-full mb-3", delay: 0.05 },
    { className: "h-2 rounded-full bg-peri/30 w-full mb-2", delay: 0.18 },
    { className: "h-2 rounded-full bg-peri/30 w-[80%] mb-6", delay: 0.3 },
  ];

  return (
    <div
      ref={containerRef}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase">
          Draft report
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Skeleton Lines */}
      <SkeletonBuild lines={skeletonLines} isInView={isInView} duration={0.8} />

      {/* Placeholder Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="h-14 rounded-lg bg-paper border border-peri/20" />
        <div className="h-14 rounded-lg bg-paper border border-peri/20" />
        <div className="h-14 rounded-lg bg-paper border border-peri/20" />
      </div>

      {/* PPTX & Google Slides Export Chip */}
      <BadgeFade isInView={isInView} delay={0.55} duration={0.6}>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-navy"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        Exported to .pptx and Google Slides, editable
      </BadgeFade>
    </div>
  );
}

export function Solutions() {
  return (
    <section id="products" className="bg-paper py-24 md:py-32">
      <div className="max-w-container mx-auto px-6 md:px-10">
        {/* Intro */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <Reveal>
            <p className="font-mono text-indigo text-[11px] mb-5 tracking-[0.08em] uppercase font-semibold">
              Solutions
            </p>
            <h2 className="font-sora font-extrabold text-navy text-[34px] md:text-[44px] leading-[1.1]">
              Three ways to take it easy on your data.
            </h2>
          </Reveal>
        </div>

        {/* 01 — Performance */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-6">
          <Reveal className="order-2 md:order-1">
            <PerformanceChartVisual />
          </Reveal>

          <Reveal className="order-1 md:order-2" delay={0.1}>
            <p className="font-mono text-indigo text-[11px] mb-2 tracking-[0.08em] uppercase font-semibold">
              01
            </p>
            <h3 className="font-sora font-bold text-ink text-2xl md:text-[28px] mb-4 leading-snug">
              Performance
            </h3>
            <p className="text-ink/70 leading-relaxed mb-6">
              Every source and every format in one dashboard. Channels, content,
              audience, campaigns, community and the competitors you watch,
              connected so the metrics talk to each other instead of sitting in
              separate files. One place to oversee everything you run, and to see
              what is actually moving it.
            </p>
            <ul className="space-y-2.5 mb-7">
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                Unified channel, content and audience performance
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                Content pillar and custom tagging
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                Campaign and post selection analysis
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                Competitor benchmarking
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                Community and comment relevance
              </li>
            </ul>
            <Link
              href="/performance"
              className="inline-flex items-center gap-2 font-bold text-indigo text-sm relative group py-1"
            >
              Explore Performance
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              <span
                className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-mint transition-all duration-280 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* Connector Divider */}
        <Reveal>
          <div className="flex items-center gap-4 my-12 md:my-16 max-w-2xl mx-auto">
            <div className="hairline flex-1" />
            <p className="font-mono text-ink/70 text-[10px] text-center px-2 tracking-[0.08em] uppercase">
              Performance finds the meaning.
              <br />
              Report makes it ready to present.
            </p>
            <div className="hairline flex-1" />
          </div>
        </Reveal>

        {/* 02 — Report */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="font-mono text-indigo text-[11px] mb-2 tracking-[0.08em] uppercase font-semibold">
              02
            </p>
            <h3 className="font-sora font-bold text-ink text-2xl md:text-[28px] mb-4 leading-snug">
              Report
            </h3>
            <p className="text-ink/70 leading-relaxed mb-6">
              Your data arrives already laid out for the meeting. Choose the
              slides, the order, the metrics and the shape of the story you want
              to tell, and the report builds itself around that. No copy-paste,
              no formatting night, and still fully editable when you want to take
              it further.
            </p>
            <ul className="space-y-2.5 mb-7">
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                Automated report generation
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                AI-powered analysis on every slide
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                Your template and structure
              </li>
              <li className="flex items-center gap-2.5 text-[14px] text-ink/75">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                Editable PowerPoint and Google Slides export
              </li>
            </ul>
            <Link
              href="/report"
              className="inline-flex items-center gap-2 font-bold text-indigo text-sm relative group py-1"
            >
              Explore Report
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              <span
                className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-mint transition-all duration-280 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <ReportMockVisual />
          </Reveal>
        </div>

        {/* 03 — Analyst Support (Dark Panel) */}
        <Reveal className="mt-14 md:mt-20">
          <div className="dark-surface rounded-2xl md:rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="grain" aria-hidden="true" />
            <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center relative z-10">
              <div>
                <p className="font-mono text-cyan text-[11px] mb-2 tracking-[0.08em] uppercase font-semibold">
                  03
                </p>
                <h3 className="font-sora font-bold text-paper text-2xl md:text-[28px] mb-4 leading-snug">
                  Analyst Support
                </h3>
                <p className="text-paper/80 leading-relaxed mb-6">
                  Digital analysts assigned to your brand. They learn your category
                  and your business questions, then work inside your data alongside
                  our engine, enriching what it produces and developing what it can
                  answer. Not a reviewer at the end. Part of your team.
                </p>
                <Link
                  href="/analyst-support"
                  className="inline-flex items-center gap-2 font-bold text-cyan text-sm relative group py-1"
                >
                  Explore Analyst Support
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                  <span
                    className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-mint transition-all duration-280 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-[14px] md:text-[15px] text-paper/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                    Named analyst working within your data
                  </li>
                  <li className="flex items-center gap-3 text-[14px] md:text-[15px] text-paper/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                    Enriched analysis written into the report
                  </li>
                  <li className="flex items-center gap-3 text-[14px] md:text-[15px] text-paper/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                    Working sessions with your team
                  </li>
                  <li className="flex items-center gap-3 text-[14px] md:text-[15px] text-paper/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint shrink-0" />
                    Ongoing research on your data
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
