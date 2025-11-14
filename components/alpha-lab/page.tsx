"use client";

import { Button } from "@/components/ui/button";
import StarBorder from "@/components/StarBorder";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ABLFormModal from "./abl-form-modal";



export interface ABLFormModalProps {
  open: boolean;
  onClose: () => void;
}


export default function AlphaLab() {
  const [index, setIndex] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const offres = [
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
  ];

  const next = () => setIndex((prev) => (prev + 1) % offres.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + offres.length) % offres.length);

  return (
    <section id="abl">
      <main className="w-full">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="min-h-96 py-20 px-4 md:px-8 bg-gradient-to-r from-[#2B4A80] to-orange-500 text-white"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Alpha Bonus Lab (ABL)</h1>
            <p className="text-2xl font-semibold mb-4">
              Incubateur & Accélérateur de Projets Innovants
            </p>
            <p className="text-lg mb-8">
              Tu as une idée, un prototype, ou tu es déjà en phase de lancement
              ?
            </p>
          </div>
        </motion.section>

        {/* Rectangle avec Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative -mt-20 mb-24 flex justify-center px-4"
        >
          <div className="bg-[#2B4A80]/90 backdrop-blur-sm border border-white/20 rounded-2xl px-8 md:px-12 py-12 text-center max-w-5xl shadow-2xl w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Alpha Bonus Lab t&apos;accompagne dans toutes les étapes de ton
              développement !
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
              Nous t&apos;offrons un accompagnement complet pour transformer tes
              ambitions en succès concrets.
            </p>

            {/* Slider */}
            <div className="relative mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.6 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-orange-400 mb-3">
                    {offres[index].title}
                  </h3>
                  <p className="text-lg text-orange-400">
                    {offres[index].desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={prev}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition"
                  aria-label="Précédent"
                >
                  <ChevronLeft size={24} />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                  {offres.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={`w-3 h-3 rounded-full transition ${
                        i === index ? "bg-orange-400" : "bg-white/30"
                      }`}
                      aria-label={`Aller à l'offre ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition"
                  aria-label="Suivant"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.section
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="py-20 px-4 md:px-8"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-orange-50 to-blue-50 p-10 rounded-lg mb-16 border-2 border-orange-200 shadow-md">
              <h3 className="text-3xl font-bold text-[#2B4A80] mb-6">
                Chez ALPHABONUS LAB, nous croyons en la force du collectif :
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Nos startups et entreprises collaborent au sein de pôles
                économiques dynamiques, favorisant les synergies,
                l&apos;innovation et les opportunités d&apos;affaires.
              </p>
            </div>

            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-[#2B4A80] mb-8">
                Rejoins une communauté ambitieuse et collaborative, et fais
                passer ton projet au niveau supérieur !
              </p>
              {/* ouvrir le modal d'inscription */}
              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="inline-block p-0 border-0 bg-transparent"
                aria-label="Ouvrir le formulaire d'inscription"
              >
                <StarBorder
                  as="div"
                  style={{ backgroundColor: "#E9550C" }}
                  color="#F97316"
                  speed="5s"
                  className="rounded-lg hover:scale-105 transition-transform animate-pulse-soft px-6 py-3"
                >
                  Remplir le formulaire d&apos;inscription
                </StarBorder>
              </button>
            </div>

            {/* Modal formulaire (affiche/masque selon isFormOpen) */}
            {isFormOpen && (
              <ABLFormModal
                Open={isFormOpen}
                onClose={() => setIsFormOpen(false)}
              />
            )}
          </div>
        </motion.section>
      </main>
    </section>
  );
}
