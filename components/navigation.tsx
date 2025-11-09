"use client"

import { useState } from "react"
import PillNav from "./PillNav";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }



  return (
    <nav className="fixed top-0 left-0 right-0 bg-transparent shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


        {/* PillNav Component */}
        <div className="hidden md:block">
          <PillNav
          logo="/logo.jpeg"
            items={[
              { label: 'Home', href: '#accueil' },
              { label: 'About', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Alpha Bonus Lab', href: '#abl' },
              { label: 'Blog', href: '#blog' },
              { label: 'Contact', href: '#contact' }
            ]}
            activeHref="#accueil"
            className="custom-nav"
            ease="power2.easeOut"
            baseColor="#E9550C"
            pillColor="#4E6182"
            hoveredPillTextColor="##4E6182"
            pillTextColor="#E9550C"
          />
          </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-3">
          <button
            onClick={() => scrollToSection("accueil")}
            className="block w-full text-left py-2 hover:opacity-70 transition"
            style={{ color: "#4E6182" }}
          >
            Accueil
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="block w-full text-left py-2 hover:opacity-70 transition"
            style={{ color: "#4E6182" }}
          >
            À propos
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="block w-full text-left py-2 hover:opacity-70 transition"
            style={{ color: "#4E6182" }}
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("abl")}
            className="block w-full text-left py-2 hover:opacity-70 transition"
            style={{ color: "#4E6182" }}
          >
            Alpha Bonus Lab
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="block w-full text-left py-2 hover:opacity-70 transition"
            style={{ color: "#4E6182" }}
          >
            Contact
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navigation
