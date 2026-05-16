"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { joinInterestList, type FormState } from "@/app/actions";
import { FadeIn } from "../fade-in";
import { SectionDivider } from "../section-divider";

const initial: FormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full inline-flex items-center justify-center px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] rounded-full bg-gold text-cream shadow-[0_10px_30px_-12px_rgba(109,61,71,0.6)] transition-all duration-500 hover:bg-gold-deep hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
    >
      {pending ? "Sending…" : "Join the Interest List"}
    </button>
  );
}

export function InterestForm() {
  const [state, formAction] = useActionState(joinInterestList, initial);

  return (
    <section id="request" className="relative bg-cream py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <FadeIn className="md:col-span-5">
          <SectionDivider label="Founding Invitation" className="mb-10 justify-start" />
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-espresso">
            Be one of the first women
            <span className="italic text-wine"> at the table.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-espresso/75 font-light">
            Our first gatherings will be intentionally small, beautifully
            curated, and invitation-led. Join the interest list to be notified
            when founding seats open.
          </p>

          <div className="mt-10 flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-espresso/55">
            <span className="hairline" aria-hidden />
            <span>Private · Hand-curated · No spam</span>
          </div>
        </FadeIn>

        <FadeIn delay={150} className="md:col-span-7">
          <div className="relative rounded-3xl border border-espresso/10 bg-cream-warm/60 p-8 md:p-12 shadow-[0_30px_70px_-40px_rgba(44,33,28,0.4)]">
            {state.status === "success" ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.5l5 5 10-10" />
                  </svg>
                </div>
                <p className="font-serif italic text-2xl md:text-3xl text-espresso leading-snug">
                  {state.message}
                </p>
                <p className="mt-4 text-espresso/65 font-light">
                  We will be in touch when founding seats open.
                </p>
              </div>
            ) : (
              <form action={formAction} className="grid gap-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field name="firstName" label="First Name" required autoComplete="given-name" />
                  <Field name="email" label="Email" type="email" required autoComplete="email" />
                </div>
                <Field name="city" label="City" autoComplete="address-level2" />

                <label className="block">
                  <span className="block font-sans text-[0.7rem] uppercase tracking-[0.28em] text-espresso/60 mb-2">
                    What are you craving more of in this season of life?
                    <span className="text-espresso/35 normal-case tracking-normal"> (optional)</span>
                  </span>
                  <textarea
                    name="craving"
                    rows={3}
                    className="w-full rounded-xl border border-espresso/15 bg-cream px-4 py-3 font-serif text-base text-espresso placeholder:text-espresso/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    placeholder="Depth. Belonging. A room where I can exhale…"
                  />
                </label>

                {state.status === "error" && state.message ? (
                  <p className="text-sm text-wine font-medium">{state.message}</p>
                ) : null}

                <SubmitButton />

                <p className="text-center text-[0.7rem] uppercase tracking-[0.24em] text-espresso/45">
                  By joining, you agree to receive thoughtful updates from At Her Table.
                </p>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
};

function Field({ name, label, type = "text", required, autoComplete }: FieldProps) {
  return (
    <label className="block">
      <span className="block font-sans text-[0.7rem] uppercase tracking-[0.28em] text-espresso/60 mb-2">
        {label}
        {required ? <span className="text-gold ml-1">*</span> : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-espresso/15 bg-cream px-4 py-3 font-serif text-base text-espresso placeholder:text-espresso/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
      />
    </label>
  );
}
