import { Button } from "../button";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden text-cream">
      <div className="absolute inset-0 atmos-candlelight" aria-hidden />
      <div className="absolute inset-0 grain" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/30 via-transparent to-espresso/80" aria-hidden />

      {/* Top nav */}
      <header className="absolute top-0 inset-x-0 z-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-7 flex items-center justify-between">
          <a href="#" className="font-serif italic text-lg md:text-xl tracking-wide text-cream">
            At Her Table
          </a>
          <nav className="hidden md:flex items-center gap-9 text-[0.7rem] uppercase tracking-[0.28em] text-cream/85">
            <a href="#about" className="hover:text-cream transition-colors">The Club</a>
            <a href="#experience" className="hover:text-cream transition-colors">Experience</a>
            <a href="#faq" className="hover:text-cream transition-colors">FAQ</a>
            <a
              href="#request"
              className="border border-cream/40 rounded-full px-5 py-2.5 hover:bg-cream hover:text-espresso transition-all"
            >
              Request Your Seat
            </a>
          </nav>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pt-28 pb-20">
        <p className="font-sans text-[0.7rem] md:text-xs uppercase tracking-[0.4em] text-gold mb-8">
          A Supper Club for Women Over 40
        </p>

        <h1 className="font-serif font-light text-[2.75rem] leading-[1.05] md:text-7xl lg:text-[5.5rem] md:leading-[1.02] text-cream">
          Come to the table
          <span className="block italic text-gold/95 mt-1">where you can exhale.</span>
        </h1>

        <p className="mt-9 max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-cream/85 font-light">
          At Her Table is an intimate supper club for women over 40 seeking
          meaningful connection, soulful conversation, and beautifully curated
          culinary experiences.
        </p>

        <div className="mt-11 flex flex-col items-center gap-5">
          <Button href="#request">Request Your Seat</Button>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-cream/70">
            Launching soon · Limited seats for our first gathering
          </p>
        </div>

        <div className="mt-16 mx-auto max-w-xl">
          <div className="h-px w-16 mx-auto bg-cream/30 mb-6" aria-hidden />
          <p className="font-serif italic text-base md:text-lg text-cream/80 leading-relaxed">
            No small talk. No performing. Just real women, beautiful food, and
            conversations that matter.
          </p>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-cream/60 z-10">
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.32em]">Scroll</span>
        <span className="w-px h-10 bg-gradient-to-b from-cream/60 to-transparent" aria-hidden />
      </div>
    </section>
  );
}
