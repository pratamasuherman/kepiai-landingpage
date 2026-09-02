import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function CustomScopeCTA() {
  return (
    <section className="dark-surface py-28 md:py-36 text-center">
      <div className="grain" aria-hidden="true" />
      <div className="max-w-2xl mx-auto px-6 relative">
        <Reveal>
          <p className="font-mono text-cyan text-[11px] mb-4 tracking-[0.08em] uppercase font-semibold">
            Not on the list?
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-sora font-extrabold text-[32px] md:text-[44px] leading-[1.15] mb-6">
            Need something the platform does not do yet?
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-paper/80 text-[16px] md:text-[17px] leading-relaxed mb-10 max-w-lg mx-auto">
            We scope it. Same foundations, new output. You are not waiting on a
            product roadmap, you are talking to the people who build it.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <Button href="mailto:halo@kepiai.co" variant="primary">
            Talk to us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
