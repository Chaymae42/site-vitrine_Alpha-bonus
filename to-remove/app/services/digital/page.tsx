"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const pathname = usePathname() || "";
  const isServicesPage = pathname.startsWith("/services");
  const router = useRouter();
  const t = useTranslations("HomePage");
  return (
    <main className="w-full">
      <Navigation />

      <section className="min-h-screen py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Bouton Retour simple */}
          <button
            onClick={() => router.back()}
            className="mb-6 text-orange-600 font-semibold"
          >
            ← Retour
          </button>
          <h1 className="text-5xl font-bold text-blue-600 mb-8 animate-fadeInUp ">
            {t("Transformation Digitale & Restructuration")}
          </h1>

          <div className="space-y-8">
            {[
              {
                title: "Digitalisation des Processus",
                desc: "Gain en efficacité et réduction de la charge administrative à travers des solutions numériques modernes",
              },
              {
                title: "Déploiement d'un ERP Intégré",
                desc: "Unification de la gestion des activités (comptabilité, achats, RH, production, CRM) et amélioration de la traçabilité des données",
              },
              {
                title: "Structuration des Processus",
                desc: "Structuration et formalisation des processus métiers, avec une cartographie claire et des procédures standardisées",
              },
              {
                title: "Mise en Place d'Outils Collaboratifs",
                desc: "ERP, plateformes de gestion de projets, intranet, suites bureautiques connectées pour une meilleure collaboration",
              },
              {
                title: "Automatisation des Tâches",
                desc: "Réduction des tâches répétitives grâce aux solutions digitales et à l'ERP ",
              },
              {
                title: "Pilotage par la Donnée",
                desc: "Tableaux de bord, reporting automatisé, indicateurs de performance (KPI) accessibles en temps réel",
              },
              {
                title: "Accompagnement au Changement",
                desc: "Formations, communication interne et développement d'une culture numérique partagée dans votre organisation",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white border-l-4 border-orange-500 p-6 rounded-lg hover:shadow-lg transition-shadow animate-slideInFromLeft"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
