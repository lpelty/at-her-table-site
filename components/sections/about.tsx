import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

export function About() {
  return (
    <section id="about" className="relative bg-cream-warm py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <FadeIn className="md:col-span-6 order-2 md:order-1">
          <SectionDivider label="What It Is" className="mb-10 justify-start" />
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-espresso">
            A supper club designed for
            <span className="italic text-wine"> connection, not performance.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-espresso/75 font-light">
            At Her Table brings together small groups of women over 40 for
            intimate dining experiences filled with warmth, intention, and
            authentic conversation.
          </p>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-espresso/75 font-light">
            Every gathering is thoughtfully curated — from the menu and music to
            the seating, prompts, and atmosphere — so connection feels natural,
            safe, and beautifully held.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 text-sm font-sans text-espresso/85">
            {[
              "Curated guest list",
              "Seasonal tasting menu",
              "Considered wine pairings",
              "Hosted conversation prompts",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                <span className="tracking-wide">{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={150} className="md:col-span-6 order-1 md:order-2">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_40px_80px_-40px_rgba(44,33,28,0.5)]">
              <div className="absolute inset-0 atmos-wine grain" aria-hidden />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" aria-hidden />
              {/* Decorative dinner-table SVG */}
              <svg
                className="absolute inset-0 m-auto w-2/3 text-cream/30"
                viewBox="0 0 200 200"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                aria-hidden
              >
                <ellipse cx="100" cy="120" rx="80" ry="22" />
                <ellipse cx="100" cy="120" rx="60" ry="16" />
                <line x1="60" y1="65" x2="60" y2="115" />
                <line x1="56" y1="55" x2="64" y2="55" />
                <path d="M55 55 Q60 40 65 55" fill="rgba(255,214,153,0.4)" stroke="none" />
                <line x1="100" y1="55" x2="100" y2="115" />
                <line x1="96" y1="45" x2="104" y2="45" />
                <path d="M95 45 Q100 28 105 45" fill="rgba(255,214,153,0.4)" stroke="none" />
                <line x1="140" y1="65" x2="140" y2="115" />
                <line x1="136" y1="55" x2="144" y2="55" />
                <path d="M135 55 Q140 40 145 55" fill="rgba(255,214,153,0.4)" stroke="none" />
              </svg>
              <p className="absolute bottom-8 left-8 right-8 font-serif italic text-cream/90 text-lg leading-snug">
                &ldquo;Linen, candlelight, and a room where every woman feels
                expected.&rdquo;
              </p>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-rose-soft/60 -z-0" aria-hidden />
            <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full bg-gold/30 -z-0" aria-hidden />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
