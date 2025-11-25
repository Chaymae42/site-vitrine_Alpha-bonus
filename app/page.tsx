"use client";
import Navigation from "@/components/navigation";
import Hero from "@/app/hero/page";
import About from "@/app/about/page";
import Services from "@/app/service/page";
import ABLSection from "@/app/alpha-lab/page";
//import Blog from "@/components/Blob/page"
import Contact from "@/app/contact/page";
import Footer from "@/app/footer";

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
  );
}
