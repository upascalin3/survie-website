import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { Contact } from "@/components/contact"
import { Faqs } from "@/components/faqs"
import { Security } from "@/components/security"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="section-dark">
        <Navbar />
        <Hero />
        {/* <Stats /> */}
      </div>

      <div className="section-light">
        <About />
      </div>

      <div className="section-dark">
        <Features />
      </div>

      <div className="section-light">
        <HowItWorks />
      </div>

      <div className="section-dark">
        <Testimonials />
      </div>

      <div className="section-light">
        <Pricing />
      </div>

      <div className="section-dark">
        <Contact />
      </div>

      <div className="section-light">
        <Faqs />
      </div>

      <div className="section-dark">
        <Security />
      </div>

      <div className="section-light">
        <Footer />
      </div>
    </main>
  )
}

