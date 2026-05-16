import { Button } from "../button";
import { FadeIn } from "../fade-in";

export function FinalCTA() {
  return (
    <section className="relative bg-espresso text-cream py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 atmos-candlelight opacity-70" aria-hidden />
      <div className="absolute inset-0 grain" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-transparent to-espresso/80" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeIn>
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.4em] text-gold mb-8">
            Your Invitation
          </p>
          <h2 className="font-serif font-light text-5xl md:text-7xl lg:text-[5rem] leading-[1.02]">
            Your seat
            <span className="block italic text-gold mt-1">is waiting.</span>
          </h2>
          <p className="mt-10 max-w-xl mx-auto text-base md:text-lg leading-relaxed text-cream/85 font-light">
            Step into a room where you do not have to perform, prove, or
            pretend. Just arrive, exhale, and belong.
          </p>
          <div className="mt-12 flex flex-col items-center gap-5">
            <Button href="#request">Request Your Seat</Button>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-cream/65">
              Limited founding seats · By invitation
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
