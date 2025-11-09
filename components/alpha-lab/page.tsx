"use client";

import { Button } from "@/components/ui/button";
import StarBorder from "@/components/StarBorder"
import Link from "next/link";

export default function AlphaLab() {
  return (
    <section id="abl">
      <main className="w-full">
        {/* Hero Section */}
        <section className="min-h-96 py-20 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-orange-500 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 animate-fadeInUp">
              Alpha Bonus Lab (ABL)
            </h1>
            <p className="text-2xl font-semibold mb-4 animate-slideInFromLeft">
              Incubateur & Accélérateur de Projets Innovants
            </p>
            <p className="text-lg mb-8 animate-slideInFromRight">
              Tu as une idée, un prototype, ou tu es déjà en phase de lancement
              ?
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 animate-fadeInUp">
              <h2 className="text-4xl font-bold text-blue-600 mb-8">
                Alpha Bonus Lab t&apos;accompagne dans toutes les étapes de ton
                développement !
              </h2>
                <p className="text-lg font-semibold text-blue-600 mb-8">
                Nous t&apos;offrons un accompagnement complet pour transformer
                tes ambitions en succès concrets.
              </p>
            </div>

            <div className="mb-16">
              <h3 className="text-3xl font-bold text-orange-500 mb-8 animate-slideInFromLeft">
                Nous t&apos;offrons :
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Un accompagnement sur mesure",
                    desc: "Pour structurer ton projet et accélérer ta croissance",
                  },
                  {
                    title: "Un programme d'incubation et d'accélération",
                    desc: "Adapté à ton secteur",
                  },
                  {
                    title: "Des services de domiciliation",
                    desc: "Et de mise en réseau",
                  },
                  {
                    title: "Une communauté d'entrepreneurs",
                    desc: "Issus de divers secteurs d'activité, qui partagent les mêmes ambitions",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200 hover:border-orange-500 transition-colors animate-slideInFromRight"
                  >
                    <h4 className="text-xl font-bold text-blue-600 mb-3">
                      {item.title}
                    </h4>
                    <p className="text-gray-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-blue-50 p-10 rounded-lg mb-16 animate-fadeInUp border-2 border-orange-200">
              <h3 className="text-3xl font-bold text-blue-600 mb-6">
                Chez ALPHABONUS LAB, nous croyons en la force du collectif :
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Nos startups et entreprises collaborent au sein de pôles
                économiques dynamiques, favorisant les synergies,
                l&apos;innovation et les opportunités d&apos;affaires.
              </p>
            </div>

            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-blue-600 mb-8">
                Rejoins une communauté ambitieuse et collaborative, et fais
                passer ton projet au niveau supérieur !
              </p>
              <Link href="/contact">
                <StarBorder
                  color="#F97316" // orange-500
                  speed="5s"
                  className="rounded-lg hover:scale-105 transition-transform"
                >
                  Remplir le formulaire d&apos;inscription
                </StarBorder>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </section>
  );
}
