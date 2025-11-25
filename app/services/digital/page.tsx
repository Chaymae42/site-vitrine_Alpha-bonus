"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function TransformationPage() {
  const pathname = usePathname() || "";
  const isServicesPage = pathname.startsWith("/services");
  const t = useTranslations("DigitalTransformation"); // Hook pour les traductions
  const locale = useLocale(); // Pour détecter la langue (fr, en, ar)
  const router = useRouter();

  // Vérifie si la langue est l'arabe pour ajuster la direction (RTL)
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  // Liste des clés définies dans le JSON
  const serviceKeys = [
    "process",
    "erp",
    "structuring",
    "collaboration",
    "automation",
    "dataDriven",
    "changeMgmt",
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
          <h1 className="text-5xl font-bold text-blue-600 mb-8 animate-fadeInUp ">
            {t("pageTitle")}
          </h1>

          <div className="space-y-8">
            {serviceKeys.map((key) => (
              <div
                key={key}
                className={`bg-white p-6 rounded-lg hover:shadow-lg transition-shadow animate-slideInFromLeft 
                  ${isRTL ? "border-r-4 border-orange-500" : "border-l-4 border-orange-500"}
                `}
              >
                <h3 className="text-xl font-bold text-blue-600 mb-3">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="text-gray-700 leading-relaxed">{t(`items.${key}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
