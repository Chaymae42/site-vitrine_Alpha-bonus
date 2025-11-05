"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const sections = [
    { href: "/", label: "Accueil" },
    { href: "/about", label: "À propos de nous " },
    { href: "/services", label: "Services" },
    { href: "/alpha-lab", label: "Alpha Bonus Lab" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed w-full top-0 z-50 bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: "#4E6182" }}
            >
              α
            </div>
            <span className="text-xl font-bold" style={{ color: "#4E6182" }}>
              AlphaBonus
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className={`font-medium transition-colors ${
                  isActive(section.href) ? "border-b-2" : "hover:opacity-70"
                }`}
                /* Couleurs personnalisées pour état actif et hover */
                style={
                  isActive(section.href)
                    ? {
                        color: "#E9550C",
                        borderBottomColor: "#E9550C",
                      }
                    : {
                        color: "#4E6182",
                      }
                }
              >
                {section.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5"
          >
            <div
              className={`w-6 h-0.5 transition-all ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
              style={{ backgroundColor: "#4E6182" }}
            />
            <div
              className={`w-6 h-0.5 transition-all ${
                isOpen ? "opacity-0" : ""
              }`}
              style={{ backgroundColor: "#4E6182" }}
            />
            <div
              className={`w-6 h-0.5 transition-all ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
              style={{ backgroundColor: "#4E6182" }}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fadeInUp">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                onClick={() => setIsOpen(false)}
                className={`block w-full px-4 py-2 transition-colors font-medium ${
                  isActive(section.href) ? "font-semibold" : ""
                }`}
                /* Couleurs personnalisées pour mobile */
                style={
                  isActive(section.href)
                    ? {
                        color: "#E9550C",
                        backgroundColor: "#F5F5F5",
                      }
                    : {
                        color: "#4E6182",
                        backgroundColor: "transparent",
                      }
                }
              >
                {section.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
