import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const quotes = [
  "I want friendships that feel nourishing, not performative.",
  "I'm craving spaces where women can be honest, joyful, and real.",
  "I want to meet women who value depth, beauty, and belonging.",
];

export function Cravings() {
  return (
    <section className="relative bg-clay/40 py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 atmos-linen opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto">
          <SectionDivider label="What Women Are Craving" className="mb-10" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08] text-espresso">
            Created for women who are ready for
            <span className="italic text-wine"> something more meaningful.</span>
          </h2>
        </FadeIn>

        <div className="mt-20 grid gap-6 md:gap-8 md:grid-cols-3">
          {quotes.map((quote, i) => (
            <FadeIn key={quote} delay={i * 150}>
              <figure className="relative h-full rounded-2xl bg-cream/80 border border-espresso/10 p-10 backdrop-blur-sm">
                <span
                  className="absolute -top-5 left-8 font-serif text-7xl text-gold leading-none select-none"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <blockquote className="font-serif italic text-xl md:text-2xl text-espresso leading-snug pt-2">
                  {quote}
                </blockquote>
                <figcaption className="mt-6 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-espresso/55">
                  — A woman like you
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
