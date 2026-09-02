import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function Closing() {
  return (
    <section className="dark-surface py-28 md:py-36 text-center">
      <div className="grain" aria-hidden="true" />
      <div className="max-w-2xl mx-auto px-6 relative">
        <Reveal>
          <h2 className="font-sora font-extrabold text-[36px] md:text-[48px] leading-[1.12] mb-6">
            Chill. We&apos;ve got the metrics.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-paper/80 text-[16px] md:text-[18px] leading-relaxed mb-10 max-w-lg mx-auto">
            Tell us how your team reports today and we will show you what changes.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="mailto:halo@kepiai.co" variant="primary">
              Talk to us
            </Button>
            <Button href="/pricing" variant="outline-dark">
              See plans
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
