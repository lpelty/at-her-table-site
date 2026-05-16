import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const bullets = [
  "You are a woman over 40 craving deeper female friendships.",
  "You are tired of superficial events and forced networking.",
  "You love beautiful food, thoughtful spaces, and intentional conversation.",
  "You want to meet emotionally intelligent, open-hearted women.",
  "You value authenticity, depth, laughter, and warmth.",
  "You want a social experience that feels luxurious and safe.",
];

export function Who() {
  return (
    <section className="relative bg-cream py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-12 gap-12 md:gap-16 items-start">
        <FadeIn className="md:col-span-5 md:sticky md:top-28">
          <SectionDivider label="Who It's For" className="mb-10 justify-start" />
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-espresso">
            This table is
            <span className="italic text-wine"> for you</span> if…
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-espresso/75 font-light">
            We are gathering a specific kind of woman. If you nod at any of
            these, your seat is waiting.
          </p>
        </FadeIn>

        <FadeIn delay={120} className="md:col-span-7">
          <ul className="grid gap-4">
            {bullets.map((line, i) => (
              <li
                key={line}
                className="group flex items-start gap-5 rounded-2xl border border-espresso/10 bg-cream-warm/50 px-6 py-5 transition-all duration-500 hover:bg-cream-warm hover:border-gold/40"
              >
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream border border-gold/60 font-serif italic text-sm text-gold">
                  {i + 1}
                </span>
                <span className="text-espresso/85 text-base md:text-lg leading-relaxed font-light">
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
