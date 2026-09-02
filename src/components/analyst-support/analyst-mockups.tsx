"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import {
  SkeletonBuild,
  BadgeFade,
} from "@/components/mockup";

/**
 * Mockup 1: A named analyst, not a queue
 * Small assigned analyst card with avatar, name/role, and an active presence indicator dot fading in last.
 */
export function NamedAnalystMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Dedicated analyst
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Analyst Profile Card */}
      <div className="bg-paper p-5 rounded-xl border border-peri/15 mb-6 flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-full bg-navy/10 border-2 border-mint flex items-center justify-center font-mono font-bold text-navy text-sm">
            NP
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-mint border-2 border-white" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-sora font-bold text-navy text-base truncate">
              Nadia Paramitha
            </h4>
            <span className="font-mono text-[9px] text-indigo bg-indigo/10 px-2 py-0.5 rounded font-semibold uppercase">
              Assigned
            </span>
          </div>
          <p className="font-mono text-[10px] text-ink/65 uppercase tracking-wider mb-2">
            Senior Digital Strategist &amp; Social Analyst
          </p>
          <p className="text-[12px] text-ink/75 leading-relaxed">
            Specialized in UMKM &amp; Consumer Brands · Working in your category since 2021
          </p>
        </div>
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.55}
        className="inline-flex items-center gap-2 bg-mint/15 text-navy font-mono text-[10px] tracking-[0.08em] uppercase px-3.5 py-2 rounded-full font-semibold"
      >
        <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
        Direct Slack &amp; WhatsApp communication active
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 2: Analysis written into the report, not bolted on
 * Reuses the Report page skeleton-deck composition with an added "Analyst Read" note badge.
 */
export function EmbeddedAnalysisMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skeletonLines = [
    { className: "h-3 rounded-full bg-navy/80 w-full mb-3", delay: 0.05 },
    { className: "h-2 rounded-full bg-peri/30 w-full mb-2", delay: 0.18 },
    { className: "h-2 rounded-full bg-peri/30 w-[80%] mb-4", delay: 0.3 },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Unified deck output
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Skeleton Lines (reused composition) */}
      <SkeletonBuild lines={skeletonLines} isInView={isInView} duration={0.8} />

      {/* Embedded Analyst Read Note (Animated Beat) */}
      <BadgeFade
        isInView={isInView}
        delay={0.45}
        className="w-full bg-indigo/5 border border-indigo/25 rounded-xl p-3.5 mb-4 block text-left"
      >
        <div className="flex items-center gap-2 mb-1.5">
          <span className="font-mono text-[8px] font-bold text-paper bg-indigo px-1.5 py-0.5 rounded uppercase tracking-wider">
            Analyst Interpretation
          </span>
          <span className="font-mono text-[9px] text-ink/60">
            Nadia Paramitha · Slide 06
          </span>
        </div>
        <p className="text-[11px] text-ink/85 leading-snug font-medium">
          &ldquo;Competitor share-of-voice dropped 8% post-campaign. Recommend shifting 20% content focus toward educational Reels to capture displaced audience.&rdquo;
        </p>
      </BadgeFade>

      {/* Placeholder Grid */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="h-12 rounded-lg bg-paper border border-peri/20" />
        <div className="h-12 rounded-lg bg-paper border border-peri/20" />
        <div className="h-12 rounded-lg bg-paper border border-peri/20" />
      </div>

      {/* PPTX Export Chip */}
      <BadgeFade isInView={isInView} delay={0.65} duration={0.6}>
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
        Exported to .pptx with analyst notes baked in
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 3: Ongoing research, not a one-off
 * Horizontal cadence track of discrete markers transitioning from hollow to filled on scroll.
 */
export function OngoingCadenceMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const sessions = [
    { label: "W1: Onboarding", desc: "Channel audit" },
    { label: "W2: Sync 01", desc: "Pillar analysis" },
    { label: "W3: Campaign", desc: "Mid-month read" },
    { label: "W4: Sync 02", desc: "Full deck review" },
    { label: "Ongoing", desc: "Ad-hoc deep dive" },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Research cadence
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Timeline Container */}
      <div className="bg-paper p-5 rounded-xl border border-peri/15 mb-6">
        <p className="font-mono text-[9px] text-ink/60 uppercase font-semibold mb-4">
          Continuous Partnership Timeline
        </p>

        {/* 5-Step Staggered Fill Cadence */}
        <div className="relative flex items-center justify-between">
          {/* Background Track Line */}
          <div className="absolute left-3 right-3 top-3 h-0.5 bg-peri/20 -translate-y-1/2" />

          {sessions.map((item, i) => (
            <div key={item.label} className="relative z-10 flex flex-col items-center text-center">
              <motion.div
                className="w-6 h-6 rounded-full border-2 flex items-center justify-center mb-2"
                initial={
                  shouldReduceMotion
                    ? { backgroundColor: "#4DBE9E", borderColor: "#4DBE9E", color: "#08281f" }
                    : { backgroundColor: "#F7F7FB", borderColor: "#7A80BE", color: "transparent" }
                }
                animate={
                  isInView
                    ? { backgroundColor: "#4DBE9E", borderColor: "#4DBE9E", color: "#08281f" }
                    : shouldReduceMotion
                    ? { backgroundColor: "#4DBE9E", borderColor: "#4DBE9E", color: "#08281f" }
                    : { backgroundColor: "#F7F7FB", borderColor: "#7A80BE", color: "transparent" }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  ease: easeOutExpo,
                  delay: shouldReduceMotion ? 0 : i * 0.12 + 0.15,
                }}
              >
                <span className="text-[9px] font-bold">✓</span>
              </motion.div>
              <p className="font-mono text-[9px] text-navy font-bold uppercase truncate max-w-[58px]">
                {item.label}
              </p>
              <p className="text-[8px] text-ink/60 hidden sm:block truncate max-w-[62px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.75}
        className="inline-flex items-center gap-2 bg-indigo/10 text-indigo font-mono text-[10px] tracking-[0.08em] uppercase px-3.5 py-1.5 rounded-full font-semibold"
      >
        Bi-weekly working sessions + ongoing research between calls
      </BadgeFade>
    </div>
  );
}
