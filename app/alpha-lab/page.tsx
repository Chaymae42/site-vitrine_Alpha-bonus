"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function AlphaLab() {
  return (
    <main className="w-full">
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-96 py-20 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fadeInUp">Alpha Bonus Lab (ABL)</h1>
          <p className="text-2xl font-semibold mb-4 animate-slideInFromLeft">
            Incubateur & Accélérateur de Projets Innovants
          </p>
          <p className="text-lg mb-8 animate-slideInFromRight">
            Tu as une idée, un prototype, ou tu es déjà en phase de lancement ?
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Qu'est-ce que ABL */}
          <div className="mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-blue-600 mb-8">Alpha Bonus Lab t&apos;accompagne</h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Alpha Bonus Lab t&apos;accompagne dans toutes les étapes de ton développement ! Qu&apos;il s&apos;agisse de structurer
              ton idée, de valider ton marché, de lancer ta première version ou de scaler rapidement, nous sommes là
              pour te soutenir.
            </p>
          </div>

          {/* Ce qu'on t'offre */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-orange-500 mb-8 animate-slideInFromLeft">Nous t&apos;offrons :</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Accompagnement Sur Mesure",
                  desc: "Pour structurer ton projet et accélérer ta croissance",
                },
                {
                  title: "Programme Adapté",
                  desc: "D'incubation et d'accélération conçu pour ton secteur d'activité",
                },
                {
                  title: "Services de Domiciliation",
                  desc: "Et de mise en réseau avec les acteurs clés de l'écosystème marocain",
                },
                {
                  title: "Communauté Dynamique",
                  desc: "D'entrepreneurs issus de divers secteurs qui partagent tes ambitions",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200 hover:border-orange-500 transition-colors animate-slideInFromRight"
                >
                  <h4 className="text-xl font-bold text-blue-600 mb-3">{item.title}</h4>
                  <p className="text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Force du collectif */}
          <div className="bg-gradient-to-r from-orange-50 to-blue-50 p-10 rounded-lg mb-16 animate-fadeInUp border-2 border-orange-200">
            <h3 className="text-3xl font-bold text-blue-600 mb-6">La Force du Collectif</h3>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Chez ALPHABONUS LAB, nous croyons en la force du collectif. Nos startups et entreprises collaborent au
              sein de pôles économiques dynamiques, favorisant les synergies, l&apos;innovation et les opportunités
              d&apos;affaires.
            </p>
            <p className="text-lg font-semibold text-orange-600">
              Au-delà de l&apos;incubation traditionnelle, nous construisons un écosystème où tes idées peuvent vraiment
              s&apos;épanouir et se concrétiser.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-6 text-lg rounded-lg animate-pulse-glow">
              Rejoins Notre Communauté
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
