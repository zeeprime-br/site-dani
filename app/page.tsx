import { Hero } from "@/components/sections/hero"
import { PainSection } from "@/components/sections/pain-section"
import { Pillars } from "@/components/sections/pillars"
import { Testimonials } from "@/components/sections/testimonials"
import { About } from "@/components/sections/about"
import { Journey } from "@/components/sections/journey"
import { Investment } from "@/components/sections/investment"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <PainSection />
      <Pillars />
      <Testimonials />
      <About />
      <Journey />
      <Investment />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
