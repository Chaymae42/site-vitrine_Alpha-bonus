"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Direction d'investissement & Subventions",
      description: "Accompagnement pour l'obtention des primes et subventions étatiques",
      icon: "📊",
      link: "/services/investment",
    },
    {
      id: 2,
      title: "Accompagnement Complet des Investisseurs",
      description: "End-to-End pour investisseurs marocains et internationaux",
      icon: "🌍",
      link: "/services/investment",
    },
    {
      id: 3,
      title: "Transformation Digitale",
      description: "Digitalisation et restructuration des processus",
      icon: "💻",
      link: "/services/digital",
    },
    {
      id: 4,
      title: "Formation & Développement",
      description: "Développement des talents et renforcement des compétences",
      icon: "📚",
      link: "/services/training",
    },
    {
      id: 5,
      title: "Recrutement Stratégique",
      description: "Acquisition de talents stratégiques pour votre entreprise",
      icon: "👥",
      link: "/services/recruitment",
    },
  ]

  return (
    <main className="w-full">
      <Navigation />

      <section className="min-h-screen py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-blue-600 mb-6 text-center animate-fadeInUp">Nos Services</h1>
          <p className="text-xl text-gray-600 text-center mb-16 animate-slideInFromLeft">
            Découvrez nos solutions complètes et intégrées pour votre succès
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link key={service.id} href={service.link}>
                <div className="bg-white border-2 border-blue-200 rounded-lg p-8 hover:shadow-lg hover:border-orange-500 transition-all cursor-pointer transform hover:scale-105 animate-fadeInUp">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-blue-600 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <span className="text-orange-500 font-bold hover:text-orange-600">En savoir plus →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
