"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function InvestmentServices() {
  const router = useRouter();
  const t = useTranslations("InvestmentServices");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr"

  // Clés pour la première liste (Section 1)
  const section1Keys = ["identification", "assembly", "followUp", "reporting"];

  // Clés pour la deuxième liste (Section 2 - avec gras)
  const section2Keys = [
    "feasibility",
    "regulatory",
    "incentives",
    "operational",
    "postInvest",
  ];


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

          {/* Service 1 */}
          <div className="mb-16 animate-slideInFromLeft">
            <h2 className="text-3xl font-bold text-orange-500 mb-6">
              {t("section1.title")}
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              {t("section1.desc")}
            </p>

            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                {t("section1.boxTitle")}
              </h3>
              <ul className="space-y-3 text-gray-700">
                {section1Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    <span className="text-orange-500 font-bold me-3 text-xl">
                      •
                    </span>
                    <span>{t(`section1.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>


          {/* Service 2 */}
          <div className="animate-slideInFromRight">
            <h2 className="text-3xl font-bold text-orange-500 mb-6">
              {t("section2.title")}
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              {t("section2.desc")}
            </p>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                {t("section2.boxTitle")}
              </h3>
              <ul className="space-y-3 text-gray-700">
                {section2Keys.map((key) => (
                  <li key={key} className="flex items-start">
                    <span className="text-orange-500 font-bold me-3 text-xl">
                      •
                    </span>
                    <span>
                      {/* Partie en gras (Titre de l'item) */}
                      <strong>{t(`section2.items.${key}.bold`)} </strong>
                      {/* Reste du texte */}
                      {t(`section2.items.${key}.text`)}
                    </span>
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
