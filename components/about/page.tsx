"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeInSection } from "../fade-in-section";
import Image from "next/image";
import Lottie from "lottie-react";


export default function About() {
  return (
    <section id="about">
      <main className="w-full">
        <section className="min-h-screen py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Qui sommes-nous */}
            <FadeInSection>
              <div className="mb-20">
                <h1 className="text-5xl font-bold text-blue-800 mb-8">
                  Qui Sommes-Nous ?
                </h1>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Image à gauche */}
                  <div className="relative h-[400px] rounded-lg overflow-hidden">
                    <Image
                      src="/bg-about.png"
                      alt="AlphaBonus Team"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Texte à droite */}
                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed text-gray-700">
                      AlphaBonus est un cabinet marocain spécialisé dans
                      l&apos;ingénierie et l&apos;accompagnement global des
                      entreprises et des investisseurs. Notre mission est de
                      transformer vos ambitions en succès concrets sur le
                      territoire marocain.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-700">
                      Nous offrons une expertise complète et intégrée, agissant
                      comme un guichet unique pour la sécurisation de
                      l&apos;investissement, l&apos;optimisation des
                      subventions, la transformation digitale, le renforcement
                      des talents et le recrutement stratégique.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-700">
                      Notre force réside dans notre approche personnalisée,
                      notre connaissance approfondie de l&apos;écosystème
                      marocain (incitations, réglementations) et notre
                      engagement à vous accompagner jusqu&apos;à l&apos;atteinte
                      de vos objectifs concrets.
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>

            {/* Vision & Valeurs */}
            <FadeInSection>
              <div className="mb-20">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Left: Titre + intro */}
                  <div className="order-2 md:order-1">
                    <h2 className="text-4xl font-bold text-orange-500 mb-6">
                      Notre Engagement : Vision, Valeurs et Avantages
                    </h2>
                    {/* Vision */}
                    <div className="mb-16 animate-slideInFromLeft">
                      <h3 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-x-4">

                        Notre Vision
                        {/* Icône GIF pour la Vision */}
                        <div className="w-10 h-10 ml-3 relative"> {/* Ajoutez relative pour Image fill */}
                          <Image
                            src="/lottie-animations/Eye blinking.gif" // Chemin vers votre GIF
                            alt="Icône Vision"
                            fill
                            unoptimized
                          />
                        </div>
                        </h3>
                    <p className="text-lg text-gray-700">
                      Notre vision est de devenir le partenaire de référence pour
                      les entreprises et investisseurs, contribuant activement à un
                      tissu économique marocain plus compétitif, innovant et durable.
                    </p>
                  </div>
                  </div>

                  {/* Right: Cartes (flip) */}
                  <div className="order-1 md:order-2">
                    <div className="animate-slideInFromRight">
                      <h3 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-x-4">

                        Nos Valeurs
                         {/* Icône GIF pour la Vision */}
                        <div className="w-10 h-10 mr-3 relative"> {/* Ajoutez relative pour Image fill */}
                          <Image
                            src="/lottie-animations/idea Bulb.gif" // Chemin vers votre GIF
                            alt="Icône Vision"
                            fill
                            unoptimized
                          />
                        </div>
                        </h3>
                        Notre action est guidée par quatre piliers fondamentaux
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        <FlipCard
                          key={idx}
                          title={valeur.title}
                          desc={valeur.desc}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </FadeInSection>

            {/* Pourquoi AlphaBonus */}
            <FadeInSection>
              <div
                className="bg-gradient-to-r from-blue-600 to-orange-500 text-white p-10 rounded-lg shadow-xl
                  transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                style={{
                  animation: "fadeZoom 1.2s ease-out",
                }}
              >
                <h3 className="text-3xl font-bold mb-4">
                  Pourquoi AlphaBonus ?
                </h3>
                <p className="text-lg leading-relaxed">
                  Nous offrons une expertise unique combinant une connaissance
                  approfondie du cadre réglementaire marocain (incitations à
                  l&apos;investissement) et un réseau établi auprès des
                  organismes clés. Notre garantie : la confidentialité et la
                  fiabilité dans le traitement de vos données stratégiques.
                </p>
              </div>
            </FadeInSection>
          </div>
        </section>
      </main>
    </section>
  );
}

function FlipCard({ title, desc }: { title: string; desc: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="flip-card w-full h-40 md:h-36"
      onClick={() => setFlipped((s) => !s)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setFlipped((s) => !s);
      }}
      aria-pressed={flipped}
    >
      <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
        {/* Front */}
        <div className="flip-front bg-blue-50 border-l-4 border-orange-500 rounded-lg p-5 flex items-center justify-center">
          <h4 className="text-lg font-semibold text-blue-700">{title}</h4>
        </div>

        {/* Back */}
        <div className="flip-back bg-white border rounded-lg p-4 shadow-md flex items-center justify-center">
          <p className="text-gray-700 text-sm">{desc}</p>
        </div>
      </div>

      <style jsx>{`
        .flip-card {
          perspective: 1000px;
          cursor: pointer;
        }
        .flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.65s cubic-bezier(0.2, 1, 0.3, 1);
          transform-style: preserve-3d;
        }
        /* hover flip for non-touch devices */
        .flip-card:hover .flip-inner {
          transform: rotateY(180deg);
        }
        .flip-inner.flipped {
          transform: rotateY(180deg);
        }
        .flip-front,
        .flip-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.5rem;
        }
        .flip-front {
          transform: rotateY(0deg);
        }
        .flip-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
