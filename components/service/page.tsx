"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      id: 1,
      title: " Direction d’investissement & Accompagnement aux subventions étatiques",
      description:
        "Accompagnement pour l'obtention des primes et subventions étatiques",
      icon: "📊",
      link: "/services/investment",
    },
    {
      id: 2,
      title: " Transformation digitale & Restructuration",
      description: "Digitalisation et restructuration des processus",
      icon: "💻",
      link: "/services/digital",
    },
    {
      id: 3,
      title: "Pôle Formation : Développement des Talents & Renforcement des Compétences",
      description: "Développement des talents et renforcement des compétences",
      icon: "📚",
      link: "/services/training",
    },
    {
      id: 4,
      title: " Pôle Recrutement : Acquisition de Talents Stratégiques",
      description: "Acquisition de talents stratégiques pour votre entreprise",
      icon: "👥",
      link: "/services/recruitment",
    },
  ];

  // Typez explicitement les variants
  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut", // "easeOut" est une chaîne d'easing valide
      },
    },
  };

  return (
    <section id="services">
      <main className="w-full">
        <section className="min-h-screen py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={container}
              className="text-center mb-16"
            >
              <motion.h1
                variants={item} // Ici, utilisez item pour la variante de h1
                className="text-5xl font-bold text-[#E9550C] mb-6 animate-fadeInUp"
              >
                Nos Services
              </motion.h1>

              <motion.p variants={item} className="text-xl text-gray-600">
                Découvrez nos solutions complètes et intégrées pour votre succès
              </motion.p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {services.map((service) => (
                <motion.div key={service.id} variants={item} className="h-full">
                  <Link href={service.link} passHref legacyBehavior>
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="block h-full bg-white border-2 border-blue-200 rounded-lg p-8 hover:shadow-lg hover:border-orange-500 transition-all cursor-pointer transform"
                    >
                      <div className="text-5xl mb-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold mb-3" style={{ color: "#4E6182" }}>
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                      <span className="text-orange-500 font-bold hover:text-orange-600">
                        En savoir plus →
                      </span>
                    </motion.a>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </section>
  );
}