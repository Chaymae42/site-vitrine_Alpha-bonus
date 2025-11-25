"use client";

import Navigation from "@/components/navigation";
import Footer from "@/app/footer";
import { useRouter } from "next/navigation";

export default function InvestmentServices() {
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
            Direction d&apos;Investissement & Accompagnement aux Subventions
          </h1>

          {/* Service 1 */}
          <div className="mb-16 animate-slideInFromLeft">
            <h2 className="text-3xl font-bold text-orange-500 mb-6">
              Accompagnement pour l&apos;obtention des primes et subventions
              étatiques:
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Maximisez le retour sur votre capital. Notre rôle est de sécuriser
              et d&apos;optimiser les aides financières publiques disponibles au
              Maroc pour réduire significativement le coût de votre
              investissement.
            </p>

            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                Nos prestations incluent :
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    Identification des programmes adaptés pour l&apos;obtention
                    d&apos;une prime allant jusqu&apos;à 30% du programme
                    d&apos;investissement
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    Montage complet du dossier d&apos;investissement : Rapport
                    d&apos;investissement, Business plan détaillé et conforme
                    aux attentes de chaque organisme, Dossier administratif &
                    technique
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    Suivi et coordination avec les organismes jusqu&apos;au
                    versement des primes
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    Reporting régulier sur l&apos;avancement du dossier
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Service 2 */}
          <div className="animate-slideInFromRight">
            <h2 className="text-3xl font-bold text-orange-500 mb-6">
              Accompagnement End-to-End des Investisseurs Marocains et
              Internationaux :
            </h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Investissez au Maroc en toute sérénité. Que vous soyez un
              investisseur marocain ou étranger, AlphaBonus est votre partenaire
              unique pour réussir votre implantation et votre croissance au
              Maroc.
            </p>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                Nous gérons l&apos;intégralité du processus, de la première idée
                à la pleine opérationnalité de votre projet :
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    <strong>Étude de Faisabilité & Stratégie :</strong> Analyse
                    de marché, positionnement stratégique et optimisation du
                    montage financier
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    <strong>
                      Assistance Réglementaire et Administrative :
                    </strong>{" "}
                    Création d&apos;entreprise, obtention des licences, et
                    conformité légale au Maroc (guichet unique)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    <strong>
                      Recherche et Négociation d&apos;Incentives :
                    </strong>{" "}
                    Identification et mobilisation des aides à
                    l&apos;investissement (subventions, exonérations fiscales)
                    pour maximiser votre retour sur investissement
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    <strong>Soutien Opérationnel :</strong> Accompagnement pour
                    la recherche de locaux/terrains, le recrutement et la mise
                    en place des structures de gestion
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 font-bold mr-3">•</span>
                  <span>
                    <strong>Suivi Post-Investissement :</strong> Monitoring de
                    la performance , reporting et appui à l&apos;expansion
                    future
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
