"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionTemplate,
  MotionValue,
} from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { Button } from "@/components/ui/button";

function subscribePointerFine(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

interface ConvergingPieceConfig {
  id: string;
  src: string;
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  delay: number;
  bobDuration: number;
  bobDistance: number;
  target: {
    x: string;
    y: string;
    scale: number;
    endScroll: number;
    fadeStartScroll: number;
    fadeEndScroll: number;
  };
}

// Five converging pieces targeting the center of the dashboard
const CONVERGING_PIECES: ConvergingPieceConfig[] = [
  {
    id: "glyph",
    src: "/hero/glyph.webp",
    style: {
      left: "40.0%",
      top: "4.54%",
      width: "20.5%",
      height: "19.3%",
    },
    delay: 0.12,
    bobDuration: 2.3,
    bobDistance: 3,
    target: {
      x: "8%",
      y: "132%",
      scale: 0.35,
      endScroll: 0.48,
      fadeStartScroll: 0.36,
      fadeEndScroll: 0.5,
    },
  },
  {
    id: "panel-performance",
    src: "/hero/panel-performance.webp",
    style: {
      left: "10.7%",
      top: "12.72%",
      width: "22.1%",
      height: "14.53%",
    },
    delay: 0.24,
    bobDuration: 2.8,
    bobDistance: 3.5,
    target: {
      x: "136%",
      y: "135%",
      scale: 0.36,
      endScroll: 0.52,
      fadeStartScroll: 0.38,
      fadeEndScroll: 0.54,
    },
  },
  {
    id: "panel-content",
    src: "/hero/panel-content.webp",
    style: {
      left: "68.0%",
      top: "14.0%",
      width: "21.84%",
      height: "15.9%",
    },
    delay: 0.36,
    bobDuration: 3.2,
    bobDistance: 3,
    target: {
      x: "-124%",
      y: "111%",
      scale: 0.36,
      endScroll: 0.46,
      fadeStartScroll: 0.34,
      fadeEndScroll: 0.48,
    },
  },
  {
    id: "panel-audience",
    src: "/hero/panel-audience.webp",
    style: {
      left: "3.12%",
      top: "34.07%",
      width: "22.28%",
      height: "18.93%",
    },
    delay: 0.6,
    bobDuration: 2.9,
    bobDistance: 3.5,
    target: {
      x: "169%",
      y: "-21%",
      scale: 0.38,
      endScroll: 0.58,
      fadeStartScroll: 0.42,
      fadeEndScroll: 0.6,
    },
  },
  {
    id: "panel-campaigns",
    src: "/hero/panel-campaigns.webp",
    style: {
      left: "71.75%",
      top: "33.91%",
      width: "25.4%",
      height: "13.63%",
    },
    delay: 0.72,
    bobDuration: 3.4,
    bobDistance: 3,
    target: {
      x: "-128%",
      y: "-8%",
      scale: 0.38,
      endScroll: 0.54,
      fadeStartScroll: 0.4,
      fadeEndScroll: 0.56,
    },
  },
];

function HeroConvergingPieceItem({
  piece,
  scrollYProgress,
  shouldReduceMotion,
}: {
  piece: ConvergingPieceConfig;
  scrollYProgress: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}) {
  // Continuous scroll-scrubbed convergence transforms toward dashboard
  const scrollX = useTransform(
    scrollYProgress,
    [0, piece.target.endScroll],
    ["0%", piece.target.x]
  );
  const scrollY = useTransform(
    scrollYProgress,
    [0, piece.target.endScroll],
    ["0%", piece.target.y]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, piece.target.endScroll],
    [1, piece.target.scale]
  );
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, piece.target.fadeStartScroll, piece.target.fadeEndScroll],
    [1, 1, 0]
  );

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? {
              position: "absolute",
              left: piece.style.left,
              top: piece.style.top,
              width: piece.style.width,
              height: piece.style.height,
            }
          : {
              position: "absolute",
              left: piece.style.left,
              top: piece.style.top,
              width: piece.style.width,
              height: piece.style.height,
              x: scrollX,
              y: scrollY,
              scale: scrollScale,
              opacity: scrollOpacity,
            }
      }
      className="pointer-events-none will-change-[transform,opacity]"
    >
      {/* Entrance Animation Layer: brief fade + subtle 5px settle */}
      <motion.div
        className="w-full h-full"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          delay: shouldReduceMotion ? 0 : piece.delay,
          ease: easeOutExpo,
        }}
      >
        {/* Idle-Bob Loop Layer: independent drift, diminishing with outer scale/opacity */}
        <motion.div
          className="w-full h-full relative"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-piece.bobDistance, piece.bobDistance],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: piece.bobDuration,
                  ease: "easeInOut",
                  delay: piece.delay + 0.45,
                }
          }
        >
          <Image
            src={piece.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 180px, 30vw"
            className="object-contain pointer-events-none"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function HeroDashboardItem({
  scrollYProgress,
  shouldReduceMotion,
}: {
  scrollYProgress: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}) {
  // Dashboard is the visual anchor: nearly still and the last/slowest to fade
  const scrollY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0%", "0%", "-6%"]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.5, 0.9],
    [1, 1, 0.95]
  );
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 0.9],
    [1, 1, 0]
  );

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? {
              position: "absolute",
              left: "36.36%",
              top: "27.86%",
              width: "30.93%",
              height: "23.47%",
            }
          : {
              position: "absolute",
              left: "36.36%",
              top: "27.86%",
              width: "30.93%",
              height: "23.47%",
              y: scrollY,
              scale: scrollScale,
              opacity: scrollOpacity,
            }
      }
      className="pointer-events-none will-change-[transform,opacity]"
    >
      {/* Entrance Animation Layer */}
      <motion.div
        className="w-full h-full"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          delay: shouldReduceMotion ? 0 : 0.48,
          ease: easeOutExpo,
        }}
      >
        {/* Idle-Bob Loop Layer */}
        <motion.div
          className="w-full h-full relative"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [-2.5, 2.5],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 2.5,
                  ease: "easeInOut",
                  delay: 0.48 + 0.45,
                }
          }
        >
          <Image
            src="/hero/dashboard.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 240px, 40vw"
            className="object-contain pointer-events-none"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot
  );

  // Scroll-linked continuous tracking on the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroCopyY = useTransform(scrollYProgress, [0, 1], [0, -46]);
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);

  const glowYNum = useTransform(scrollYProgress, [0, 1], [-8, 36]);
  const glowY = useMotionTemplate`${glowYNum}%`;

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [0.8, 0]);

  // Cursor spotlight coordinates
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 20 });
  const canSpotlight = isFinePointer && !shouldReduceMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canSpotlight || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightPos({ x, y });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="dark-surface pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden"
    >
      {/* Background radial mint glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useMotionTemplate`radial-gradient(1100px 620px at 82% ${glowY}, rgba(77, 190, 158, 0.16), transparent 60%)`,
        }}
        aria-hidden="true"
      />

      {/* Grain overlay */}
      <div className="grain" aria-hidden="true" />

      {/* Cursor spotlight */}
      {canSpotlight && (
        <div
          className="spotlight"
          style={{
            background: `radial-gradient(480px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(59, 194, 216, 0.10), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      <div className="max-w-container mx-auto px-6 md:px-10 relative grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column — Copy */}
        <motion.div
          id="heroCopy"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: heroCopyY,
                  opacity: heroCopyOpacity,
                }
          }
          className="will-change-[transform,opacity]"
        >
          <h1 className="font-sora font-extrabold text-[36px] leading-[1.08] sm:text-[46px] md:text-[54px] mb-6">
            We go hard on social analytics for your KPI. You go chill in capybara mode.
          </h1>
          <p className="text-paper/80 text-[16px] md:text-[17px] leading-relaxed max-w-[460px] mb-9">
            Data is scattered, and it is stressing everyone out. Instagram in one
            export, TikTok in another, all of it pasted into a sheet somebody has
            to clean first. And once it is clean, the real job has not even started:
            what moved, why, and how to get it presentable by Monday. Kepiai takes
            that off your mind.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="#products" variant="primary">
              Explore Kepiai
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Button>
            <Button href="mailto:halo@kepiai.co" variant="outline-dark" data-cta-location="hero">
              Talk to us
            </Button>
          </div>
        </motion.div>

        {/* Right Column — Illustrated Hero Scene */}
        <div
          className="relative w-full max-w-[520px] mx-auto aspect-[1122/1321] select-none"
          aria-hidden="true"
        >
          {/* Base Layer: Backdrop Image — HARD RULE: 100% static, NEVER receives any transform, parallax, or animation */}
          <Image
            src="/hero/backdrop.webp"
            alt=""
            width={1122}
            height={1321}
            priority
            sizes="(min-width: 1024px) 520px, 90vw"
            className="w-full h-full object-contain pointer-events-none"
          />

          {/* Overlaid Data Panels: Continuous Scroll Convergence toward Dashboard */}
          <div className="absolute inset-0 pointer-events-none">
            {/* 5 Converging Pieces */}
            {CONVERGING_PIECES.map((piece) => (
              <HeroConvergingPieceItem
                key={piece.id}
                piece={piece}
                scrollYProgress={scrollYProgress}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}

            {/* Central Anchor: Dashboard */}
            <HeroDashboardItem
              scrollYProgress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        id="scrollCue"
        style={shouldReduceMotion ? { opacity: 0.6 } : { opacity: scrollCueOpacity }}
        className="scroll-cue"
        aria-hidden="true"
      >
        <span className="font-mono text-paper/55 text-[9px] tracking-[0.08em] uppercase">
          Scroll
        </span>
        <span className="line">
          <span className="dot" />
        </span>
      </motion.div>
    </section>
  );
}
