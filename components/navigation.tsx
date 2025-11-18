"use client";

import { useState, useEffect } from "react";
import PillNav from "./PillNav";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#4E6182] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* PillNav Component */}
        <div className="hidden md:block relative w-full">
          {/* logo à gauche (géré ici, pas dans PillNav) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-40">
            <img src="/logo.webp" alt="logo" className="w-24 h-auto" />
          </div>
           {/* PillNav sans logo (PillNav doit centrer ses items via absolute centering) */}
          <div className="w-full"></div>
          <PillNav
            items={[
              { label: "Acceuil", href: "#accueil" },
              { label: "À propos de nous", href: "#about" },
              { label: "Services", href: "#services" },
              { label: "Alpha Bonus Lab", href: "#abl" },
              { label: "Blog", href: "#blog" },
              { label: "Contact", href: "#contact" },
            ]}
            activeHref="#accueil"
            className="custom-nav"
            ease="power2.easeOut"
            baseColor="#ffffff"
            pillColor="#E9550C"
            hoveredPillTextColor="#4E6182"
            pillTextColor="#ffffff"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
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
  );
};

export default Navigation;
