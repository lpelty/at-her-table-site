export function Footer() {
  return (
    <footer className="relative bg-cream border-t border-espresso/10 py-16 md:py-20 text-espresso">
      <div className="mx-auto max-w-6xl px-6 md:px-10 grid gap-12 md:grid-cols-12 items-start">
        <div className="md:col-span-5">
          <p className="font-serif italic text-2xl md:text-3xl text-espresso leading-snug">
            At Her Table
          </p>
          <p className="mt-4 font-serif italic text-espresso/65 text-base md:text-lg leading-relaxed">
            Beautiful food. Real conversation. A place to belong.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-espresso/55 mb-4">
            Contact
          </p>
          <a
            href="mailto:hello@athertable.com"
            className="text-espresso/85 hover:text-gold transition-colors block"
          >
            hello@athertable.com
          </a>
        </div>

        <div className="md:col-span-2">
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-espresso/55 mb-4">
            Follow
          </p>
          <a
            href="https://instagram.com/athertable"
            target="_blank"
            rel="noopener noreferrer"
            className="text-espresso/85 hover:text-gold transition-colors"
          >
            @athertable
          </a>
        </div>

        <div className="md:col-span-2 md:text-right">
          <a
            href="#request"
            className="inline-flex items-center gap-2 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-espresso hover:text-gold transition-colors"
          >
            Request Your Seat
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-14 pt-8 border-t border-espresso/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-espresso/45 font-sans tracking-wide">
        <p>© {new Date().getFullYear()} At Her Table. All rights reserved.</p>
        <p className="font-serif italic">Made with care, for women who deserve more.</p>
      </div>
    </footer>
  );
}
