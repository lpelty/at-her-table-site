import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const other = [
  "Loud rooms",
  "Surface-level small talk",
  "Business-card energy",
  "Uncurated groups",
  "Leave feeling drained",
];

const ours = [
  "Intimate gatherings",
  "Conversation with depth",
  "Curated seating",
  "Sensory dining experience",
  "Leave feeling nourished",
];

export function Differentiation() {
  return (
    <section className="relative bg-cream-warm py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto">
          <SectionDivider label="The Difference" className="mb-10" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08] text-espresso">
            More than dinner.
            <span className="italic text-wine"> More than networking.</span>
          </h2>
        </FadeIn>

        <div className="mt-20 grid md:grid-cols-2 gap-6 md:gap-10">
          <FadeIn>
            <article className="h-full rounded-3xl border border-espresso/15 bg-cream/60 p-10 md:p-12">
              <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-espresso/50 mb-6">
                Other Events
              </p>
              <ul className="space-y-5">
                {other.map((item) => (
                  <li key={item} className="flex items-start gap-4 text-espresso/55">
                    <span className="mt-2 h-px w-5 bg-espresso/30 shrink-0" aria-hidden />
                    <span className="font-serif text-xl md:text-2xl leading-snug line-through decoration-espresso/30 decoration-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </FadeIn>

          <FadeIn delay={150}>
            <article className="relative h-full rounded-3xl bg-espresso text-cream p-10 md:p-12 overflow-hidden shadow-[0_30px_70px_-30px_rgba(44,33,28,0.6)]">
              <div className="absolute inset-0 atmos-wine opacity-30" aria-hidden />
              <div className="relative">
                <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-gold mb-6">
                  At Her Table
                </p>
                <ul className="space-y-5">
                  {ours.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <span className="mt-3 h-1.5 w-1.5 rounded-full bg-gold shrink-0" aria-hidden />
                      <span className="font-serif italic text-xl md:text-2xl leading-snug text-cream">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
