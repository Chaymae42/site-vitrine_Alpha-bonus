"use client";

import Link from "next/link";
import Contact from "./contact/page";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";
  const tNav = useTranslations("nav");

  // Configuration des liens de navigation avec leurs clés de traduction
  const navLinks = [
    { id: "accueil", label: tNav("home") },
    { id: "about", label: tNav("about") },
    { id: "services", label: tNav("services") },
    { id: "Alpha Bonus Lab", label: tNav("Alpha Bonus Lab") }, // Alpha Lab
    { id: "Contact", label: tNav("Contact") },
  ];

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // Si on n'est pas sur la page d'accueil, on redirige vers l'accueil avec l'ancre
      // window.location.href = `/${locale}/#${id}`;
      // Note: adaptez l'URL selon votre structure de routing
    }
  };

  return (
    <footer
      className="w-full text-white py-12"
      style={{ backgroundColor: "#334C7D" }}
      dir={dir}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo.webp"
                alt="Logo d'entreprise"
                className="h-10 md:h-12"
              />
            </div>
            <p className="text-white text-sm">
              {t("description")}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-500">{t("headers.navigation")}</h4>
            <ul className="space-y-2 text-sm text-white">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleScroll(item.id)}
                    className="hover:text-orange-500 transition-colors text-start"                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-500">{t("headers.services")}</h4>
            <ul className="space-y-2 text-sm text-white">
              <li>
                <Link
                  href="/services/investment"
                  className="hover:text-orange-500 transition-colors"
                >
                  {t("services.investment")}
                </Link>
              </li>
              <li>
                <Link
                  href="/services/digital"
                  className="hover:text-orange-500 transition-colors"
                >
                  {t("services.digital")}
                </Link>
              </li>
              <li>
                <Link
                  href="/services/training"
                  className="hover:text-orange-500 transition-colors"
                >
                  {t("services.training")}
                </Link>
              </li>
              <li>
                <Link
                  href="/services/recruitment"
                  className="hover:text-orange-500 transition-colors"
                >
                  {t("services.recruitment")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-500">{t("headers.contact")}</h4>
            <ul className="space-y-2 text-sm text-white">
              <li>
                {t("contactInfo.emailLabel")}
                <a
                  href="mailto:contact@abonus.ma"
                  className="text-orange-500 hover:underline"
                >
                  contact@abonus.ma
                </a>
              </li>
              <li>
                {t("contactInfo.phoneLabel")}{" "}
                <a
                  href="tel:+212622859593"
                  className="text-orange-500 hover:underline"
                >
                  +212 622 859 593
                </a>
              </li>
              <li>{t("contactInfo.country")}</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-8 text-center text-white text-sm">
          <p>{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
