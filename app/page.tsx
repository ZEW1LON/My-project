import Header from "@/components/header"
import Hero from "@/components/hero"
import TrustedBy from "@/components/trusted-by"
import Services from "@/components/services"
import Projects from "@/components/projects"
import Blog from "@/components/blog"
import CTA from "@/components/cta"
import About from "@/components/about"
import Footer from "@/components/footer"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import FinalCTA from "@/components/final-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <TrustedBy />
      <Services />
      <Projects />
      <About />
      <Blog />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <CTA />
      <Footer />
    </main>
  )
}
