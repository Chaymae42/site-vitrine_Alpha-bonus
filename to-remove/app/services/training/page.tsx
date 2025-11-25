"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";

export default function TrainingServices() {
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
            Développement des Talents & Renforcement des Compétences
          </h1>

          <p className="text-xl leading-relaxed text-gray-700 mb-12 animate-slideInFromLeft">
            Investir dans le capital humain est la clé d&apos;une croissance
            durable. Nous concevons et délivrons des solutions de formation
            sur-mesure pour aligner les compétences de vos équipes avec vos
            objectifs stratégiques au Maroc.
          </p>

          <div className="space-y-8">
            <div className="bg-blue-50 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                Ingénierie de la Formation Adaptée
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">→</span>
                  <span>
                    Diagnostic des Besoins (DAP) et Conception de Parcours
                    Personnalisés (techniques, managériaux, digitaux)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 font-bold mr-3">→</span>
                  <span>
                    Mobilisation des Dispositifs de Financement (ex : OFPPT)
                    pour optimiser votre budget formation
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 p-8 rounded-lg animate-slideInFromLeft">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">
                Domaines d&apos;Expertise Clés
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-orange-500 mb-3">
                    Compétences Humaines
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Soft Skills & Management</li>
                    <li>• Leadership</li>
                    <li>• Communication interculturelle</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-orange-500 mb-3">
                    Compétences Métier
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Finance</li>
                    <li>• Gestion de projet</li>
                    <li>• Marketing</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-orange-500 mb-3">
                    Compétences Digitales
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• ERP</li>
                    <li>• Outils collaboratifs</li>
                    <li>• Transformation numérique</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-blue-200 p-8 rounded-lg animate-slideInFromRight">
              <h2 className="text-2xl font-bold text-orange-500 mb-4">
                Suivi et Évaluation
              </h2>
              <p className="text-gray-700 mb-4">
                Nous offrons des formations dans différents formats pour
                répondre à vos besoins :
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">✓</span>
                  <span>Formations présentielles et à distance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">✓</span>
                  <span>Coaching individuel personnalisé</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">✓</span>
                  <span>
                    Évaluation systématique de l&apos;impact sur la performance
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
