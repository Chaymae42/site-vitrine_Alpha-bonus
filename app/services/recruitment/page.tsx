"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function RecruitmentServices() {
  const router = useRouter();
  const t = useTranslations("RecruitmentServices");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  // Clés pour les listes
  const section1Keys = ["definition", "sourcing", "headhunting"];
  const section2Keys = ["interviews", "tests", "refCheck"];
  const section3Keys = ["negotiation", "adminSupport", "onboarding"];

  return (
    <main className="w-full " dir={dir}>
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
            <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-orange-500 animate-slideInFromRight">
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

            <div
              className={`bg-orange-50 p-8 rounded-lg animate-slideInFromLeft 
              ${isRTL ? "border-r-4" : "border-l-4"} border-blue-600`}
            >
              <h2 className="text-2xl font-bold text-blue-600 mb-4">
                {t("section2.title")}
              </h2>
              <ul className="space-y-3 text-gray-700">
                {section2Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    <span
                      className={`text-orange-500 font-bold me-3 ${isRTL ? "rotate-180" : ""}`}
                    >
                      →
                    </span>
                    <span>{t(`section2.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border-2 border-blue-200 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                {t("section3.title")}
              </h2>
              <ul className="space-y-3 text-gray-700">
                {section3Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    {/* Le checkmark ✓ est universel, pas besoin de rotation */}
                    <span className="text-blue-600 font-bold me-3">✓</span>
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
