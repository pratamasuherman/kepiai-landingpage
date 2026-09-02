"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import {
  GrowBars,
  SkeletonBuild,
  BadgeFade,
} from "@/components/mockup";

/**
 * Mockup 1: Reports build themselves
 * Skeleton lines building in, a small thumbnail grid, and an export badge.
 */
export function ReportBuildMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skeletonLines = [
    { className: "h-3 rounded-full bg-navy/80 w-full mb-3", delay: 0.05 },
    { className: "h-2 rounded-full bg-peri/30 w-full mb-2", delay: 0.18 },
    { className: "h-2 rounded-full bg-peri/30 w-[80%] mb-6", delay: 0.3 },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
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

/**
 * Mockup 2: AI-powered analysis on every slide
 * Slide skeleton with simple chart and an annotated AI callout/bubble drawing in beside it.
 */
export function SlideAnalysisMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const bars = [
    { height: "35%", bg: "bg-peri/30", delay: 0.05 },
    { height: "50%", bg: "bg-peri/30", delay: 0.1 },
    { height: "45%", bg: "bg-cyan/60", delay: 0.15 },
    { height: "85%", bg: "bg-mint", delay: 0.2 },
    { height: "40%", bg: "bg-peri/30", delay: 0.25 },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Slide intelligence
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Slide Preview Canvas */}
      <div className="bg-paper rounded-xl p-5 border border-peri/15 mb-6">
        {/* Slide Header */}
        <div className="flex items-center justify-between mb-4 border-b border-peri/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-ink/60 uppercase font-semibold">
              Slide 04
            </span>
            <span className="text-peri/40">·</span>
            <span className="font-mono text-[9px] text-navy font-bold uppercase">
              Video Duration vs. Retention
            </span>
          </div>
          <span className="w-2 h-2 rounded-full bg-mint" />
        </div>

        {/* Slide Content Grid: Chart + AI Callout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          {/* Chart column */}
          <div className="bg-white p-3.5 rounded-lg border border-peri/15">
            <p className="font-mono text-[8px] text-ink/60 uppercase mb-2 font-semibold">
              Avg. Watch Time by Length
            </p>
            <GrowBars
              bars={bars}
              isInView={isInView}
              duration={0.6}
              className="flex items-end gap-1.5 h-16"
            />
          </div>

          {/* AI Insight Callout Bubble */}
          <motion.div
            className="bg-white border border-mint/50 rounded-xl p-3.5 shadow-sm relative"
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, x: 0 }
                : { opacity: 0, scale: 0.94, x: 10 }
            }
            animate={
              isInView
                ? { opacity: 1, scale: 1, x: 0 }
                : shouldReduceMotion
                ? { opacity: 1, scale: 1, x: 0 }
                : { opacity: 0, scale: 0.94, x: 10 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              ease: easeOutExpo,
              delay: shouldReduceMotion ? 0 : 0.35,
            }}
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="font-mono text-[8px] text-navy font-bold uppercase tracking-wider bg-mint/20 px-1.5 py-0.5 rounded">
                AI Interpretation
              </span>
            </div>
            <p className="text-[11px] text-ink/85 leading-snug font-medium">
              Retention lift +18% concentrated in educational reels over 45s.
              Recommend maintaining longer format for pillar content.
            </p>
          </motion.div>
        </div>
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.7}
        className="inline-flex items-center gap-2 bg-indigo/10 text-indigo font-mono text-[10px] tracking-[0.08em] uppercase px-3.5 py-1.5 rounded-full font-semibold"
      >
        Automated first-pass analysis on every generated slide
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 3: Your template, your structure
 * Row of template swatches with one animating into a selected state, followed by an export chip.
 */
export function TemplateStructureMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const templates = [
    { name: "Standard Minimal", isSelected: false, slides: "8 slides" },
    { name: "Executive Deck", isSelected: true, slides: "14 slides" },
    { name: "Content Breakdown", isSelected: false, slides: "12 slides" },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Brand templates
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      {/* Templates Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
        {templates.map((tpl, i) => (
          <motion.div
            key={tpl.name}
            className={`p-4 rounded-xl border transition-[background-color,border-color,box-shadow] duration-300 flex flex-col justify-between ${
              tpl.isSelected
                ? "bg-white border-indigo shadow-[0_8px_20px_-6px_rgba(48,62,153,0.25)]"
                : "bg-paper border-peri/15 opacity-75"
            }`}
            initial={
              shouldReduceMotion
                ? { y: 0, opacity: tpl.isSelected ? 1 : 0.75 }
                : { y: 8, opacity: 0.5 }
            }
            animate={
              isInView
                ? {
                    y: tpl.isSelected && !shouldReduceMotion ? -4 : 0,
                    opacity: tpl.isSelected ? 1 : 0.75,
                  }
                : shouldReduceMotion
                ? { y: 0, opacity: tpl.isSelected ? 1 : 0.75 }
                : { y: 8, opacity: 0.5 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              ease: easeOutExpo,
              delay: shouldReduceMotion ? 0 : i * 0.08 + 0.1,
            }}
          >
            <div>
              {/* Template thumbnail header */}
              <div className="h-12 rounded-lg bg-peri/10 border border-peri/15 mb-3 flex items-center justify-center relative overflow-hidden">
                <div className="flex gap-1">
                  <div className="w-5 h-6 bg-white rounded-sm border border-peri/20" />
                  <div className="w-5 h-6 bg-white rounded-sm border border-peri/20" />
                </div>
                {tpl.isSelected && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-mint" />
                )}
              </div>
              <p className="font-sora font-semibold text-ink text-xs mb-1">
                {tpl.name}
              </p>
              <p className="font-mono text-[9px] text-ink/60 uppercase">
                {tpl.slides}
              </p>
            </div>

            {tpl.isSelected && (
              <div className="mt-3">
                <span className="inline-block bg-indigo text-paper font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Active Brand Template
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.65}
        className="inline-flex items-center gap-2 bg-mint/15 text-navy font-mono text-[10px] tracking-[0.08em] uppercase px-3.5 py-2 rounded-full font-semibold"
      >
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
        Exported to .pptx and Google Slides, editable in brand colors
      </BadgeFade>
    </div>
  );
}
