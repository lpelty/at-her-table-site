import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const rituals = [
  {
    title: "Handwritten Place Cards",
    body: "Your name, in ink, waiting for you at the table.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="4" y="9" width="24" height="14" rx="1.5" />
        <path d="M9 14h14M9 18h10" strokeLinecap="round" />
        <path d="M22 7l3 3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Candlelit Tables",
    body: "Soft light. Long shadows. The hush of a room that knows how to hold you.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M16 5c2.5 3 2.5 5.5 0 7-2.5-1.5-2.5-4 0-7z" fill="currentColor" fillOpacity="0.15" />
        <rect x="13" y="13" width="6" height="11" rx="0.5" />
        <path d="M11 24h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Seasonal Menus",
    body: "Considered, sourced, and quietly luxurious. A meal that mirrors the moment.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <circle cx="16" cy="16" r="10" />
        <circle cx="16" cy="16" r="6" />
      </svg>
    ),
  },
  {
    title: "Guided Conversation Cards",
    body: "Prompts crafted to open dialogue that actually matters.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="6" y="7" width="16" height="20" rx="1.5" transform="rotate(-6 14 17)" />
        <rect x="9" y="6" width="16" height="20" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Curated Seating",
    body: "Every guest is placed with care. No accidents at this table.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <ellipse cx="16" cy="18" rx="11" ry="3.5" />
        <circle cx="9" cy="11" r="2" />
        <circle cx="23" cy="11" r="2" />
        <circle cx="16" cy="9" r="2" />
      </svg>
    ),
  },
  {
    title: "Thoughtful Follow-Up",
    body: "A note, a photograph, the women you met — kept close after the night.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="5" y="9" width="22" height="14" rx="1.5" />
        <path d="M5 11l11 7 11-7" />
      </svg>
    ),
  },
];

export function Rituals() {
  return (
    <section className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto">
          <SectionDivider label="The Rituals" className="mb-10" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08] text-espresso">
            The beauty is
            <span className="italic text-wine"> in the details.</span>
          </h2>
        </FadeIn>

        <div className="mt-20 grid gap-px sm:grid-cols-2 lg:grid-cols-3 bg-espresso/10 border border-espresso/10 rounded-3xl overflow-hidden">
          {rituals.map((r, i) => (
            <FadeIn key={r.title} delay={(i % 3) * 100}>
              <article className="h-full bg-cream-warm/40 p-10 transition-colors duration-500 hover:bg-cream-warm">
                <div className="h-12 w-12 text-gold mb-6">{r.icon}</div>
                <h3 className="font-serif text-2xl text-espresso mb-3 leading-snug">
                  {r.title}
                </h3>
                <p className="text-espresso/70 leading-relaxed font-light">
                  {r.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
