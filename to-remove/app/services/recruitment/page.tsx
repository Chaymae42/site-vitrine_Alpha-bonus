"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";

export default function RecruitmentServices() {
  const router = useRouter();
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
          <h1 className="text-5xl font-bold text-blue-600 mb-8 animate-fadeInUp">
            Acquisition de Talents Stratégiques{" "}
          </h1>

          <p className="text-xl leading-relaxed text-gray-700 mb-12 animate-slideInFromLeft">
            Trouver les bons profils est crucial pour garantir la réussite
            opérationnelle et culturelle de votre implantation. AlphaBonus vous
            assure un recrutement ciblé, rapide et pérenne sur le marché
            marocain.
          </p>

          <div className="space-y-8">
            <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-orange-500 animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                Recrutement Ciblé et Sourcing Spécifique
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">→</span>
                  <span>Définition précise des Profils recherchés</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">→</span>
                  <span>
                    Sourcing Multi-canal pour atteindre les meilleurs talents
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">→</span>
                  <span>Chasse de Tête pour les postes stratégiques</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 p-8 rounded-lg border-l-4 border-blue-600 animate-slideInFromLeft">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">
                Évaluation Rigoureuse des Candidats
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">→</span>
                  <span>
                    Entretiens Structurés et adaptés à votre culture
                    d&apos;entreprise
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">→</span>
                  <span>Tests Psychotechniques et de Personnalité</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">→</span>
                  <span>Vérification des Références</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-2 border-blue-200 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                Accompagnement à l&apos;Intégration et Formalités
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>Assistance à la Négociation Salariale</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>
                    Soutien Administratif (permis de travail pour profils
                    étrangers)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">✓</span>
                  <span>
                    Suivi d&apos;Intégration (Onboarding) après l&apos;embauche
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
