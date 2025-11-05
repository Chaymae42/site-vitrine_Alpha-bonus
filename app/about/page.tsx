"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function About() {
  return (
    <main className="w-full">
      <Navigation />

      {/* Main Content */}
      <section className="min-h-screen py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Qui sommes-nous */}
          <div className="mb-20 animate-fadeInUp">
            <h1 className="text-5xl font-bold text-blue-600 mb-8">Qui Sommes-Nous ?</h1>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              AlphaBonus est un cabinet marocain spécialisé dans l&apos;ingénierie et l&apos;accompagnement global des entreprises
              et des investisseurs. Notre mission est de transformer vos ambitions en succès concrets sur le territoire
              marocain.
            </p>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Nous offrons une expertise complète et intégrée, agissant comme un guichet unique pour la sécurisation de
              l&apos;investissement, l&apos;optimisation des subventions, la transformation digitale, le renforcement des talents
              et le recrutement stratégique.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              Notre force réside dans notre approche personnalisée, notre connaissance approfondie de l&apos;écosystème
              marocain (incitations, réglementations) et notre engagement à vous accompagner jusqu&apos;à l&apos;atteinte de vos
              objectifs concrets.
            </p>
          </div>

          {/* Vision & Valeurs */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-orange-500 mb-12">
              Notre Engagement : Vision, Valeurs et Avantages
            </h2>

            {/* Vision */}
            <div className="mb-16 animate-slideInFromLeft">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Notre Vision</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                Notre vision est de devenir le partenaire de référence pour les entreprises et investisseurs,
                contribuant activement à un tissu économique marocain plus compétitif, innovant et durable.
              </p>
            </div>

            {/* Valeurs */}
            <div className="animate-slideInFromRight">
              <h3 className="text-2xl font-bold text-blue-600 mb-8">Nos Valeurs</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Excellence",
                    desc: "Garantir des prestations de qualité, adaptées et mesurables.",
                  },
                  {
                    title: "Proximité",
                    desc: "Comprendre les besoins réels de chaque client et instaurer une relation de confiance durable.",
                  },
                  {
                    title: "Innovation",
                    desc: "Proposer des solutions modernes et efficaces, notamment dans la transformation digitale.",
                  },
                  {
                    title: "Engagement",
                    desc: "Accompagner nos clients de manière End-to-End jusqu'à la pleine réalisation de leurs projets.",
                  },
                ].map((valeur, idx) => (
                  <div key={idx} className="bg-blue-50 p-6 rounded-lg border-l-4 border-orange-500">
                    <h4 className="text-xl font-bold text-blue-600 mb-3">{valeur.title}</h4>
                    <p className="text-gray-700">{valeur.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pourquoi AlphaBonus */}
          <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white p-10 rounded-lg animate-fadeInUp">
            <h3 className="text-2xl font-bold mb-4">Pourquoi AlphaBonus ?</h3>
            <p className="text-lg leading-relaxed">
              Nous offrons une expertise unique combinant une connaissance approfondie du cadre réglementaire marocain
              (incitations à l&apos;investissement) et un réseau établi auprès des organismes clés. Notre garantie : la
              confidentialité et la fiabilité dans le traitement de vos données stratégiques.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
