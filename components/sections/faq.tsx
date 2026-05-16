"use client";

import { useState } from "react";
import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const faqs = [
  {
    q: "Is this only for single women?",
    a: "No. At Her Table is for women over 40 in any relationship season who desire meaningful female connection.",
  },
  {
    q: "Do I need to come with a friend?",
    a: "No. Most women will come on their own. The experience is designed to make arrival feel warm and easy.",
  },
  {
    q: "Is this a networking event?",
    a: "No. It is a connection-first supper club, not a business networking event.",
  },
  {
    q: "What should I expect?",
    a: "A beautifully hosted dinner, intentional conversation, delicious food and drinks, and a small group of women who are open to meaningful connection.",
  },
  {
    q: "Where will gatherings take place?",
    a: "Locations will be shared with invited guests. The first gatherings will be intimate and curated.",
  },
  {
    q: "How do I get invited?",
    a: "Join the interest list or request your seat. Founding seats will be limited.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-cream-warm py-28 md:py-40">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <FadeIn className="text-center">
          <SectionDivider label="Questions" className="mb-10" />
          <h2 className="font-serif font-light text-4xl md:text-6xl leading-[1.08] text-espresso">
            Everything you might be
            <span className="italic text-wine"> wondering.</span>
          </h2>
        </FadeIn>

        <div className="mt-16">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <FadeIn key={item.q} delay={i * 60}>
                <div className="border-b border-espresso/15">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                  >
                    <span className="font-serif text-xl md:text-2xl text-espresso pr-2 leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 grid place-items-center h-9 w-9 rounded-full border border-espresso/25 text-espresso transition-all duration-500 ${isOpen ? "rotate-45 bg-espresso text-cream border-espresso" : "group-hover:border-gold group-hover:text-gold"}`}
                      aria-hidden
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 1v12M1 7h12" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={id}
                    role="region"
                    className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 pb-7" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-espresso/75 leading-relaxed text-base md:text-lg font-light max-w-2xl">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
