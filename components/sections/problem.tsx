import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const cards = [
  {
    title: "Meaningful Conversation",
    body: "Move beyond surface. Settle into the kind of dialogue that lingers in your body long after the night ends.",
  },
  {
    title: "Beautiful Food & Wine",
    body: "Seasonal menus, considered pairings, candlelight. A sensory experience designed to slow you down.",
  },
  {
    title: "A Sense of Belonging",
    body: "A small, curated room of women who get it. Arrive a guest, leave feeling held.",
  },
];

export function Problem() {
  return (
    <section className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto">
          <SectionDivider label="The Why" className="mb-10" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08] text-espresso">
            Because friendship after 40 should feel
            <span className="italic text-wine"> deeper, softer, and more real.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-espresso/75 font-light max-w-2xl mx-auto">
            You have outgrown surface-level networking, loud rooms, and events
            where everyone is performing. You want meaningful conversation. You
            want women who get it. You want a space where you can be seen,
            heard, and welcomed exactly as you are.
          </p>
        </FadeIn>

        <div className="mt-20 grid gap-6 md:gap-8 md:grid-cols-3">
          {cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 120}>
              <article className="group relative h-full rounded-2xl border border-espresso/10 bg-cream-warm/40 px-8 py-12 transition-all duration-700 hover:bg-cream-warm hover:shadow-[0_24px_60px_-30px_rgba(44,33,28,0.35)] hover:-translate-y-1">
                <div className="h-px w-10 bg-gold mb-7" aria-hidden />
                <h3 className="font-serif text-2xl md:text-[1.75rem] text-espresso mb-4 leading-tight">
                  {card.title}
                </h3>
                <p className="text-espresso/70 leading-relaxed font-light">
                  {card.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
