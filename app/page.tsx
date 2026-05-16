import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Who } from "@/components/sections/who";
import { Differentiation } from "@/components/sections/differentiation";
import { InterestForm } from "@/components/sections/interest-form";
import { Cravings } from "@/components/sections/cravings";
import { Rituals } from "@/components/sections/rituals";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { StickyCTA } from "@/components/sticky-cta";

export default function Page() {
  return (
    <main>
      <Hero />
      <Problem />
      <About />
      <Experience />
      <Who />
      <Differentiation />
      <InterestForm />
      <Cravings />
      <Rituals />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </main>
  );
}
