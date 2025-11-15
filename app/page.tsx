"use client"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero/page"
import About from "@/components/about/page"
import Services from "@/components/service/page"
import ABLSection from "@/components/alpha-lab/page"
//import Blog from "@/components/Blob/page"
import Contact from "@/components/contact/page"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <ABLSection />
     {/*<Blog />*/}
      <Contact />
      <Footer />
    </main>
  )
}
