"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function TrainingServices() {
  const router = useRouter();
  const t = useTranslations("TrainingServices");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  // Clés simples pour Section 1
  const section1Keys = ["diagnosis", "funding"];

  // Catégories pour la grille (Section 2)
  const expertiseCategories = ["softSkills", "hardSkills", "digitalSkills"];
  // Clés des items à l'intérieur de chaque catégorie (1, 2, 3)
  const expertiseItemKeys = ["1", "2", "3"];

  // Clés pour Section 3
  const section3Keys = ["formats", "coaching", "impact"];

  return (
    <main className="w-full" dir={dir}>
      <Navigation />

      <section className="min-h-screen py-20 px-4 md:px-8 text-start">
        <div className="max-w-4xl mx-auto">
          {/* Bouton Retour simple */}
          <button
            onClick={() => router.back()}
            className={`mb-6 text-orange-600 font-semibold flex items-center gap-2 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            {t("backButton")}
          </button>
          <h1 className="text-5xl font-bold text-blue-600 mb-8 animate-fadeInUp">
            {t("pageTitle")}
          </h1>

          <p className="text-xl leading-relaxed text-gray-700 mb-12 animate-slideInFromLeft">
            {t("intro")}
          </p>

          <div className="space-y-8">
            {/* Section 1 - Ingénierie */}
            <div className="bg-blue-50 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                {t("section1.title")}
              </h2>
              <ul className="space-y-3 text-gray-700">
                  {section1Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    <span
                      className={`text-blue-600 font-bold me-3 ${isRTL ? "rotate-180" : ""}`}
                    >
                      →
                    </span>
                    <span>{t(`section1.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 2 - Domaines d'Expertise (Grid) */}
            <div className="bg-orange-50 p-8 rounded-lg animate-slideInFromLeft">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">
                {t("section2.title")}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
               {expertiseCategories.map((category) => (
                  <div key={category}>
                    <h3 className="font-bold text-orange-500 mb-3">
                      {t(`section2.categories.${category}.title`)}
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      {expertiseItemKeys.map((itemKey) => (
                        <li key={itemKey}>
                          • {t(`section2.categories.${category}.items.${itemKey}`)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3 - Suivi et Évaluation */}
            <div className="bg-white border-2 border-blue-200 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                {t("section3.title")}
              </h2>
              <p className="text-gray-700 mb-4">
                {t("section3.desc")}
              </p>
              <ul className="space-y-3 text-gray-700">
                {section3Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    {/* 'me-3' ajoute une marge à la fin (droite en LTR, gauche en RTL) */}
                    <span className="text-orange-500 font-bold me-3">✓</span>
                    <span>{t(`section3.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
