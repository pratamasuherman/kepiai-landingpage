"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import {
  LineDraw,
  SkeletonBuild,
  BadgeFade,
  useCountUp,
} from "@/components/mockup";

/**
 * Mockup 1: Data sources sync
 * Small platform nodes start at scattered positions, animate into an aligned row,
 * a connecting line draws between them, and a "Synced" badge fades in last.
 */
export function DataSourcesSyncMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const sources = [
    { name: "Instagram", icon: "IG", initial: { x: -14, y: -16, rotate: -14 } },
    { name: "TikTok", icon: "TT", initial: { x: 12, y: 14, rotate: 12 } },
    { name: "Facebook", icon: "FB", initial: { x: -10, y: 12, rotate: -10 } },
    { name: "Custom API", icon: "API", initial: { x: 16, y: -12, rotate: 8 } },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Data sources
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      <div className="relative py-6 px-4 bg-paper rounded-xl border border-peri/15 mb-6 overflow-hidden">
        {/* Animated Connecting Line */}
        <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 pointer-events-none">
          <LineDraw
            points="10,15 90,15 170,15 250,15"
            stroke="var(--mint, #4DBE9E)"
            strokeWidth={2}
            duration={0.9}
            delay={0.35}
            isInView={isInView}
            viewBox="0 0 260 30"
            svgClassName="w-full h-8 overflow-visible"
          />
        </div>

        {/* 4 Aligning Nodes */}
        <div className="relative z-10 grid grid-cols-4 gap-3 text-center">
          {sources.map((source, i) => (
            <motion.div
              key={source.name}
              className="flex flex-col items-center gap-2"
              initial={
                shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : {
                      x: source.initial.x,
                      y: source.initial.y,
                      rotate: source.initial.rotate,
                      opacity: 0.6,
                    }
              }
              animate={
                isInView
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : shouldReduceMotion
                  ? { x: 0, y: 0, rotate: 0, opacity: 1 }
                  : {
                      x: source.initial.x,
                      y: source.initial.y,
                      rotate: source.initial.rotate,
                      opacity: 0.6,
                    }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                ease: easeOutExpo,
                delay: shouldReduceMotion ? 0 : i * 0.08,
              }}
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-peri/30 shadow-sm flex items-center justify-center">
                <span className="font-mono text-navy font-bold text-xs tracking-wider">
                  {source.icon}
                </span>
              </div>
              <span className="font-mono text-ink/70 text-[9px] tracking-[0.08em] uppercase">
                {source.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.7}
        className="inline-flex items-center gap-2 bg-mint/15 text-navy font-mono text-[10px] tracking-[0.08em] uppercase px-3.5 py-2 rounded-full font-semibold"
      >
        <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
        Synced · 4/4 channels connected &amp; clean
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 2: Content tagging
 * Small skeleton content grid with colored tag-chips animating and snapping onto tiles.
 */
export function ContentTaggingMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const tiles = [
    {
      title: "Reel: Product Demo",
      tag: "Product Education",
      tagColor: "bg-mint/15 text-navy border-mint/30",
      lines: ["h-2 w-full bg-peri/30", "h-2 w-3/4 bg-peri/20"],
      delay: 0.2,
    },
    {
      title: "Carousel: Behind the scenes",
      tag: "Brand Story",
      tagColor: "bg-cyan/15 text-navy border-cyan/30",
      lines: ["h-2 w-full bg-peri/30", "h-2 w-4/5 bg-peri/20"],
      delay: 0.35,
    },
    {
      title: "Post: Community Q&A",
      tag: "Community",
      tagColor: "bg-peri/20 text-navy border-peri/35",
      lines: ["h-2 w-full bg-peri/30", "h-2 w-2/3 bg-peri/20"],
      delay: 0.5,
    },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Content tagging
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
        {tiles.map((tile, i) => (
          <div
            key={i}
            className="p-4 rounded-xl bg-paper border border-peri/15 flex flex-col justify-between min-h-[140px]"
          >
            <div>
              <div className="h-10 rounded-lg bg-peri/10 border border-peri/15 mb-3 flex items-center justify-center">
                <span className="font-mono text-peri text-[9px] tracking-wider uppercase">
                  media_{i + 1}.mp4
                </span>
              </div>
              <SkeletonBuild
                lines={tile.lines.map((cls) => ({ className: cls }))}
                isInView={isInView}
                duration={0.7}
              />
            </div>

            <div className="mt-3">
              <BadgeFade
                isInView={isInView}
                delay={tile.delay}
                className={`inline-block border font-mono text-[9px] tracking-[0.06em] uppercase px-2 py-0.5 rounded-md font-semibold ${tile.tagColor}`}
              >
                #{tile.tag}
              </BadgeFade>
            </div>
          </div>
        ))}
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.75}
        className="inline-flex items-center gap-2 bg-indigo/10 text-indigo font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 rounded-full font-semibold"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
        Custom taxonomy mapped across all channels
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 3: Post selection
 * Grid of post thumbnails where a subset animates to a selected state (border + slight lift)
 * while the unselected posts settle at reduced opacity.
 */
export function PostSelectionMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const posts = [
    { id: 1, title: "Launch Reel", isSelected: true, date: "Aug 12" },
    { id: 2, title: "Daily Story", isSelected: false, date: "Aug 13" },
    { id: 3, title: "Promo Carousel", isSelected: true, date: "Aug 14" },
    { id: 4, title: "Repost UGC", isSelected: false, date: "Aug 15" },
    { id: 5, title: "Behind The Scenes", isSelected: true, date: "Aug 16" },
    { id: 6, title: "Engagement Q&A", isSelected: false, date: "Aug 17" },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Campaign filter
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      <div className="flex items-center justify-between py-2 px-3 bg-paper rounded-lg border border-peri/15 mb-4 text-[11px] font-mono">
        <span className="text-ink font-semibold uppercase tracking-wider">
          Filter: Ramadhan Campaign
        </span>
        <span className="text-indigo font-bold">3 posts selected</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            className={`p-3 rounded-xl border transition-[background-color,border-color,box-shadow] duration-300 ${
              post.isSelected
                ? "bg-white border-indigo/80 shadow-[0_8px_20px_-6px_rgba(48,62,153,0.22)]"
                : "bg-paper/70 border-peri/20"
            }`}
            initial={
              shouldReduceMotion
                ? { opacity: post.isSelected ? 1 : 0.45, y: 0 }
                : { opacity: 0.7, y: 0 }
            }
            animate={
              isInView
                ? {
                    opacity: post.isSelected ? 1 : 0.45,
                    y: post.isSelected && !shouldReduceMotion ? -4 : 0,
                  }
                : shouldReduceMotion
                ? { opacity: post.isSelected ? 1 : 0.45, y: 0 }
                : { opacity: 0.7, y: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              ease: easeOutExpo,
              delay: shouldReduceMotion ? 0 : i * 0.06 + 0.1,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[8px] text-ink/60 uppercase">
                {post.date}
              </span>
              {post.isSelected && (
                <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-indigo text-paper text-[8px] font-bold">
                  ✓
                </span>
              )}
            </div>
            <div className="h-8 rounded bg-peri/10 mb-1.5" />
            <p className="font-mono text-[9px] text-ink/80 truncate font-semibold">
              {post.title}
            </p>
          </motion.div>
        ))}
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.65}
        className="inline-flex items-center gap-2 bg-indigo/10 text-indigo font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 rounded-full font-semibold"
      >
        Isolated campaign metrics calculated
      </BadgeFade>
    </div>
  );
}

/**
 * Mockup 4: Community leaderboard
 * Short ranked list of 4 rows with animated count-up numbers and subtle ranking settlement.
 */
export function CommunityLeaderboardMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  const count1 = useCountUp(482, isInView);
  const count2 = useCountUp(319, isInView);
  const count3 = useCountUp(247, isInView);
  const count4 = useCountUp(186, isInView);

  const contributors = [
    {
      rank: "01",
      handle: "@sara.style",
      relevance: "98% relevance",
      score: count1,
      badge: "Top Advocate",
      badgeColor: "bg-mint/20 text-navy",
    },
    {
      rank: "02",
      handle: "@dimas_media",
      relevance: "92% relevance",
      score: count2,
      badge: "High Impact",
      badgeColor: "bg-cyan/20 text-navy",
    },
    {
      rank: "03",
      handle: "@kulinersby",
      relevance: "88% relevance",
      score: count3,
    },
    {
      rank: "04",
      handle: "@clara.creative",
      relevance: "85% relevance",
      score: count4,
    },
  ];

  return (
    <div
      ref={ref}
      className="border border-peri/20 rounded-2xl p-6 md:p-8 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-ink/70 text-[10px] tracking-[0.08em] uppercase font-semibold">
          Community relevance
        </p>
        <p className="font-mono text-indigo text-[10px] tracking-[0.08em] uppercase font-semibold">
          Illustrative view
        </p>
      </div>

      <div className="space-y-2.5 mb-6">
        {contributors.map((c, i) => (
          <motion.div
            key={c.rank}
            className="flex items-center justify-between p-3 rounded-xl bg-paper border border-peri/15"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: easeOutExpo,
              delay: shouldReduceMotion ? 0 : i * 0.09 + 0.1,
            }}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold text-xs text-indigo">
                {c.rank}
              </span>
              <div className="w-7 h-7 rounded-full bg-navy/10 border border-peri/30 flex items-center justify-center font-mono text-[10px] text-navy font-bold">
                {c.handle.slice(1, 3).toUpperCase()}
              </div>
              <div>
                <p className="font-sora font-semibold text-ink text-xs leading-none">
                  {c.handle}
                </p>
                <p className="font-mono text-[8px] text-ink/60 uppercase mt-0.5">
                  {c.relevance}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {c.badge && (
                <span
                  className={`hidden sm:inline-block font-mono text-[8px] tracking-wider uppercase px-2 py-0.5 rounded font-semibold ${c.badgeColor}`}
                >
                  {c.badge}
                </span>
              )}
              <div className="text-right">
                <p className="font-sora font-bold text-navy text-sm leading-none">
                  {c.score}
                </p>
                <p className="font-mono text-[8px] text-ink/60 uppercase tracking-wider">
                  pts
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <BadgeFade
        isInView={isInView}
        delay={0.7}
        className="inline-flex items-center gap-2 bg-mint/15 text-navy font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-1.5 rounded-full font-semibold"
      >
        Semantic relevance score · Advocates surfaced
      </BadgeFade>
    </div>
  );
}
