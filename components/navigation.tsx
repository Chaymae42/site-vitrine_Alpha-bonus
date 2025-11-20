"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import PillNav from "./PillNav";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // DÉTECTION : Où sommes-nous ?
  const isHomePage = pathname === "/";
  const isServicePage = pathname?.startsWith("/services");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // LOGIQUE COULEUR DE FOND
  // Solide si on a scrollé OU si on est sur une page service
  const shouldBeSolid = scrolled || isServicePage;

  // LOGIQUE DE L'ÉLÉMENT ACTIF (La pilule colorée)
  // Si on est dans /services..., la pilule active est "#services"
  // Sinon, par défaut c'est "#accueil" (tu pourras affiner ça avec le scroll plus tard)
  const currentActiveItem = isServicePage ? "/#services" : "#accueil";

  //  CORRECTION DES LIENS (Le problème des boutons inactifs)
  // Si on est sur l'accueil, on utilise des ancres simples (#contact).
  // Si on est AILLEURS (ex: services), on ajoute "/" devant (/#contact) pour forcer le retour à l'accueil.
  const navItems = [
    { label: "Accueil", href: isHomePage ? "#accueil" : "/" },
    { label: "À propos de nous", href: isHomePage ? "#about" : "/#about" },
    { label: "Services", href: isHomePage ? "#services" : "/#services" },
    { label: "Alpha Bonus Lab", href: isHomePage ? "#abl" : "/#abl" },
    { label: "Blog", href: isHomePage ? "#blog" : "/#blog" },
    { label: "Contact", href: isHomePage ? "#contact" : "/#contact" },
  ];

  // Fonction pour le menu mobile
  const handleMobileNavigation = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldBeSolid ? "bg-[#334C7D] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo et Menu PC */}
        <div className="hidden md:block relative w-full">
          {/* Logo cliquable */}
          <div
            className="absolute left-6 top-1/2 -translate-y-1/2 z-40 cursor-pointer"
            onClick={() => router.push('/')}
          >
            <img src="/logo.webp" alt="logo" className="w-24 h-auto" />
          </div>
          <div className="w-full"></div>
          <PillNav
            items={navItems}
            // C'est ici que la magie opère pour la sélection :
            activeHref={currentActiveItem}
            className="custom-nav"
            ease="power2.easeOut"
            baseColor="#ffffff"
            pillColor="#E9550C"
            hoveredPillTextColor="#4E6182"
            pillTextColor="#ffffff"
          />
        </div>

        {/* Bouton Menu Mobile */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke={shouldBeSolid ? "white" : "currentColor"}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-3">
          <button onClick={() => handleMobileNavigation("accueil")} className="block w-full text-left py-2 text-[#4E6182]">
            Accueil
          </button>
          <button onClick={() => handleMobileNavigation("about")} className="block w-full text-left py-2 text-[#4E6182]">
            À propos
          </button>
          <button onClick={() => handleMobileNavigation("services")} className="block w-full text-left py-2 text-[#4E6182]">
            Services
          </button>
          <button onClick={() => handleMobileNavigation("abl")} className="block w-full text-left py-2 text-[#4E6182]">
            Alpha Bonus Lab
          </button>
          <button onClick={() => handleMobileNavigation("contact")} className="block w-full text-left py-2 text-[#4E6182]">
            Contact
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;