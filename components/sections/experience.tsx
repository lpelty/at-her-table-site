import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const steps = [
  {
    label: "Arrive",
    body: "Welcomed into a warm, beautifully styled space lit by candlelight. Your name on a handwritten card.",
  },
  {
    label: "Settle",
    body: "A signature aperitif and an intentional opening moment to land in the room — and in yourself.",
  },
  {
    label: "Gather",
    body: "Share a curated, seasonal meal with a small circle of women who value depth as much as you do.",
  },
  {
    label: "Connect",
    body: "Guided conversation prompts that gently open real dialogue. The kind that stays with you.",
  },
  {
    label: "Leave",
    body: "With new connections, a full heart, and the unmistakable feeling of having truly belonged.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative bg-espresso text-cream py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 atmos-salon opacity-50" aria-hidden />
      <div className="absolute inset-0 grain" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto">
          <SectionDivider label="The Evening" className="mb-10 text-cream" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08]">
            An evening that feels like
            <span className="italic text-gold"> coming home to yourself.</span>
          </h2>
        </FadeIn>

        <ol className="mt-20 relative">
          {/* Vertical line */}
          <span
            className="absolute left-6 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-gold/0 via-gold/50 to-gold/0 -translate-x-px"
            aria-hidden
          />

          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <FadeIn key={step.label} delay={i * 100} as="li" className="relative pb-14 last:pb-0">
                <div
                  className={`md:grid md:grid-cols-2 md:gap-16 items-center ${isLeft ? "" : "md:[direction:rtl]"}`}
                >
                  {/* Numbered marker */}
                  <span className="absolute left-6 md:left-1/2 top-1 -translate-x-1/2 z-10 grid place-items-center w-10 h-10 rounded-full bg-cream text-espresso font-serif text-base shadow-[0_10px_30px_-10px_rgba(245,239,231,0.4)]">
                    {String(i + 1).padStart(2, "0").slice(-2)}
                  </span>

                  <div className={`pl-20 md:pl-0 md:[direction:ltr] ${isLeft ? "md:pr-16 md:text-right" : "md:pl-16 md:col-start-2"}`}>
                    <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-gold mb-3">
                      Step {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl text-cream mb-3 italic">
                      {step.label}
                    </h3>
                    <p className="text-cream/75 leading-relaxed font-light max-w-md md:ml-auto md:mr-0 md:[&]:max-w-md">
                      {step.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
