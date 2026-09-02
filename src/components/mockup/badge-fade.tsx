"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

export interface BadgeFadeProps {
  children: React.ReactNode;
  isInView?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}

export function BadgeFade({
  children,
  isInView = true,
  delay = 0.55,
  duration = 0.6,
  className = "inline-flex items-center gap-2 bg-mint/15 text-navy font-mono text-[10px] tracking-[0.08em] uppercase px-3 py-2 rounded-full font-semibold",
}: BadgeFadeProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: shouldReduceMotion ? 1 : 0,
        y: shouldReduceMotion ? 0 : 8,
      }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : {
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 8,
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        ease: easeOutExpo,
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
