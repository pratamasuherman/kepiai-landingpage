"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

export interface LineDrawProps {
  points?: string;
  d?: string;
  stroke?: string;
  strokeWidth?: number | string;
  duration?: number;
  delay?: number;
  isInView?: boolean;
  viewBox?: string;
  className?: string;
  svgClassName?: string;
  gradient?: {
    id: string;
    from: string;
    to: string;
  };
  children?: React.ReactNode;
}

export function LineDraw({
  points = "0,78 55,64 110,68 165,38 220,44 300,14",
  d,
  stroke = "url(#lineGrad)",
  strokeWidth = 3,
  duration = 1.3,
  delay = 0.15,
  isInView = true,
  viewBox = "0 0 300 100",
  className = "",
  svgClassName = "w-full h-28 mb-6 overflow-visible",
  gradient,
  children,
}: LineDrawProps) {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = {
    fill: "none",
    stroke,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    initial: {
      pathLength: shouldReduceMotion ? 1 : 0,
      strokeDashoffset: shouldReduceMotion ? 0 : 1,
    },
    animate: isInView
      ? { pathLength: 1, strokeDashoffset: 0 }
      : {
          pathLength: shouldReduceMotion ? 1 : 0,
          strokeDashoffset: shouldReduceMotion ? 0 : 1,
        },
    transition: {
      duration: shouldReduceMotion ? 0 : duration,
      ease: easeOutExpo,
      delay: shouldReduceMotion ? 0 : delay,
    },
  };

  return (
    <svg viewBox={viewBox} className={`${svgClassName} ${className}`.trim()}>
      <defs>
        {gradient && (
          <linearGradient id={gradient.id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={gradient.from} />
            <stop offset="100%" stopColor={gradient.to} />
          </linearGradient>
        )}
        {children}
      </defs>
      {d ? (
        <motion.path d={d} {...motionProps} />
      ) : (
        <motion.polyline pathLength={1} points={points} {...motionProps} />
      )}
    </svg>
  );
}
