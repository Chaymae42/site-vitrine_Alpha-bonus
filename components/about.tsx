{/*"use client"

import { useEffect, useState } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    const element = document.getElementById("about-content")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="apropos" className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div id="about-content" className={`${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance text-orange-600">
            À propos de nous
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto text-lg">
            Alpha Bonus Lab est une équipe passionnée dédiée à l&apos;excellence et à l&apos;innovation
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Innovation",
                description: "Nous cherchons constamment des solutions créatives et avant-gardistes pour nos clients.",
              },
              {
                icon: "💼",
                title: "Expertise",
                description: "Notre équipe réunit les meilleures compétences de l'industrie pour garantir la qualité.",
              },
              {
                icon: "🤝",
                title: "Partenariat",
                description: "Nous travaillons en étroite collaboration avec nos clients pour leur succès mutuel.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-xl border-2 border-orange-200 hover:border-orange-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
*/}