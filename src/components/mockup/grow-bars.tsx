"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

export interface BarItem {
  height: string;
  bg?: string;
  delay?: number;
  className?: string;
}

export interface GrowBarsProps {
  bars: (BarItem | string)[];
  isInView?: boolean;
  duration?: number;
  className?: string;
  barClassName?: string;
}

export function GrowBars({
  bars,
  isInView = true,
  duration = 0.7,
  className = "flex items-end gap-2 h-10 mt-6",
  barClassName = "w-full rounded-sm",
}: GrowBarsProps) {
  const shouldReduceMotion = useReducedMotion();

  const normalizedBars: BarItem[] = bars.map((bar, i) => {
    if (typeof bar === "string") {
      return {
        height: bar,
        bg: "bg-peri/40",
        delay: 0.05 + i * 0.1,
      };
    }
    return {
      ...bar,
      delay: bar.delay ?? (0.05 + i * 0.1),
    };
  });

  return (
    <div className={className}>
      {normalizedBars.map((bar, i) => (
        <motion.div
          key={i}
          className={`${barClassName} ${bar.bg || "bg-peri/40"} ${bar.className || ""}`.trim()}
          style={{ height: bar.height, transformOrigin: "bottom" }}
          initial={{ scaleY: shouldReduceMotion ? 1 : 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: shouldReduceMotion ? 1 : 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : duration,
            ease: easeOutExpo,
            delay: shouldReduceMotion ? 0 : bar.delay,
          }}
        />
      ))}
    </div>
  );
}
