"use client";

import React from "react";
import { useCountUp } from "@/lib/use-count-up";

export { useCountUp };

export interface CountUpProps {
  target: number;
  isInView?: boolean;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  target,
  isInView = true,
  duration = 900,
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const count = useCountUp(target, isInView, duration);

  return (
    <span className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
