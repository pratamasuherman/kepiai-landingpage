"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup } from "@/components/reveal";

export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const gyNum = useTransform(scrollYProgress, [0, 1], [-8, 36]);
  const gy = useMotionTemplate`${gyNum}%`;
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      ref={ref}
      className="dark-surface py-28 md:py-36 text-center"
      style={
        shouldReduceMotion ? undefined : ({ "--gy": gy } as React.CSSProperties)
      }
    >
      <div className="grain" aria-hidden="true" />
      <div className="max-w-2xl mx-auto px-6 relative">
        <RevealGroup>
          <Reveal inGroup>
            <h2 className="font-sora font-extrabold text-[36px] md:text-[48px] leading-[1.12] mb-6">
              Chill. We&apos;ve got the metrics.
            </h2>
          </Reveal>

          <Reveal inGroup>
            <p className="text-paper/80 text-[16px] md:text-[18px] leading-relaxed mb-10 max-w-lg mx-auto">
              Tell us how your team reports today and we will show you what changes.
            </p>
          </Reveal>

          <Reveal inGroup>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="mailto:halo@kepiai.co" variant="primary" data-cta-location="home_closing">
                Talk to us
              </Button>
              <Button href="/pricing" variant="outline-dark">
                See plans
              </Button>
            </div>
          </Reveal>
        </RevealGroup>
      </div>
    </motion.section>
  );
}
