"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

export interface SkeletonLine {
  height?: string;
  width?: string;
  bg?: string;
  delay?: number;
  className?: string;
}

export interface SkeletonBuildProps {
  lines: (SkeletonLine | string)[];
  isInView?: boolean;
  duration?: number;
  className?: string;
}

export function SkeletonBuild({
  lines,
  isInView = true,
  duration = 0.8,
  className = "",
}: SkeletonBuildProps) {
  const shouldReduceMotion = useReducedMotion();

  const normalizedLines: SkeletonLine[] = lines.map((line, i) => {
    if (typeof line === "string") {
      return {
        className: line,
        delay: 0.05 + i * 0.12,
      };
    }
    return {
      ...line,
      delay: line.delay ?? (0.05 + i * 0.12),
    };
  });

  return (
    <div className={className}>
      {normalizedLines.map((line, i) => {
        const defaultClass = "h-2 rounded-full bg-peri/30 w-full mb-2";
        const combinedClass = line.className
          ? `${line.className} origin-left`.trim()
          : `${defaultClass} origin-left`.trim();

        return (
          <motion.div
            key={i}
            className={combinedClass}
            style={{
              transformOrigin: "left",
              width: line.width,
              height: line.height,
              backgroundColor: line.bg ? undefined : undefined,
            }}
            initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: shouldReduceMotion ? 1 : 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : duration,
              ease: easeOutExpo,
              delay: shouldReduceMotion ? 0 : line.delay,
            }}
          />
        );
      })}
    </div>
  );
}
