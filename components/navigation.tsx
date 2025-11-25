"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import PillNav from "./PillNav";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

const Navigation = () => {
  const t = useTranslations("nav");
  const locale = useLocale();

  // Détection RTL pour inverser l'affichage (Arabe)
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // DÉTECTION : Où sommes-nous ?
  const isHomePage = pathname === `/${locale}` || pathname === "/";
  // On vérifie aussi si pathname existe pour éviter les erreurs
  const isServicePage = pathname?.startsWith("/services");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // LOGIQUE COULEUR DE FOND
  const shouldBeSolid = scrolled || isServicePage;

  // LOGIQUE DE L'ÉLÉMENT ACTIF
  // Correction ici aussi avec les backticks ` `
  const currentActiveItem = isServicePage ? `/${locale}#services` : "#accueil";

  // CORRECTION DES LIENS : Utilisation des backticks ` ` au lieu des guillemets ' '
  const navItems = [
    { label: t("home"), href: isHomePage ? "#accueil" : `/${locale}/#accueil` },
    { label: t("about"), href: isHomePage ? "#about" : `/${locale}/#about` },
    {
      label: t("services"),
      href: isHomePage ? "#services" : `/${locale}/#services`,
    },
    {
      label: t("Alpha Bonus Lab"),
      href: isHomePage ? "#abl" : `/${locale}/#abl`,
    },
    { label: t("Blog"), href: isHomePage ? "#blog" : `/${locale}/#blog` },
    {
      label: t("Contact"),
      href: isHomePage ? "#contact" : `/${locale}/#contact`,
    },
  ];

  // Fonction pour le menu mobile
  const handleMobileNavigation = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${locale}/#${sectionId}`);
    }
  };

  return (
    <nav
      dir={dir} // Important pour le support Arabe automatique
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldBeSolid ? "bg-[#334C7D] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* --- DÉBUT VERSION PC (Desktop) --- */}
        <div className="hidden md:flex items-center justify-between w-full">
          
          {/* 1. Logo (Zone Gauche) */}
          {/* flex-1 assure l'équilibre avec la zone de droite */}
          <div className="flex-1 flex justify-start">
            <div 
              className="cursor-pointer" 
              onClick={() => router.push("/")}
            >
              <img src="/logo.webp" alt="logo" className="w-24 h-auto object-contain" />
            </div>
          </div>

          {/* 2. Menu (Zone Centre) */}
          <div className="flex-none px-4">
            <PillNav
              items={navItems}
              activeHref={currentActiveItem}
              className="custom-nav"
              ease="power2.easeOut"
              baseColor="#ffffff"
              pillColor="#E9550C"
              hoveredPillTextColor="#4E6182"
              pillTextColor="#ffffff"
            />
          </div>

          {/* 3. Langue (Zone Droite) */}
          <div className="flex-1 flex justify-end">
            <LanguageSwitcher currentLocale={locale}/>
          </div>
          
        </div>
        {/* --- FIN VERSION PC --- */}


        {/* --- DÉBUT VERSION MOBILE --- */}
        {/* Logo Mobile (visible uniquement sur mobile) */}
        <div 
          className="md:hidden cursor-pointer"
          onClick={() => router.push("/")}
        >
             <img src="/logo.webp" alt="logo" className="w-20 h-auto" />
        </div>

        {/* Bouton Menu Hamburger Mobile */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke={shouldBeSolid ? "white" : "#E9550C"} // J'ai mis orange par défaut pour qu'on le voie bien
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
        {/* --- FIN VERSION MOBILE --- */}

      </div>

      {/* Menu Mobile Déroulant */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-3 shadow-lg">
          <button
            onClick={() => handleMobileNavigation("accueil")}
            className="block w-full text-start py-2 text-[#4E6182] font-medium"
          >
            {t("home")}
          </button>
          <button
            onClick={() => handleMobileNavigation("about")}
            className="block w-full text-start py-2 text-[#4E6182] font-medium"
          >
            {t("about")}
          </button>
          <button
            onClick={() => handleMobileNavigation("services")}
            className="block w-full text-start py-2 text-[#4E6182] font-medium"
          >
            {t("services")}
          </button>
          <button
            onClick={() => handleMobileNavigation("abl")}
            className="block w-full text-start py-2 text-[#4E6182] font-medium"
          >
            {t("Alpha Bonus Lab")}
          </button>
          <button
            onClick={() => handleMobileNavigation("contact")}
            className="block w-full text-start py-2 text-[#4E6182] font-medium"
          >
            {t("Contact")}
          </button>

          <div className="border-t pt-4 mt-2 flex justify-between items-center">
            <span className="text-sm text-gray-500 font-bold">Langue :</span>
            <LanguageSwitcher currentLocale={locale} />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;