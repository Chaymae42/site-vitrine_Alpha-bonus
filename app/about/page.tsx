"use client";

import { useState } from "react";
import { FadeInSection } from "../../components/fade-in-section";
import Image from "next/image";
import { FiStar, FiUsers, FiCpu, FiCheckCircle } from "react-icons/fi";
import { useTranslations, useLocale } from "next-intl";

export default function About() {
  const t = useTranslations("AboutPage");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  return (
    <section id="about">
      <main className="w-full" dir={dir}>
        <section className="min-h-screen py-20 px-4 md:px-8 text-start">
          <div className="max-w-6xl mx-auto">
            {/* Qui sommes-nous */}
            <FadeInSection>
              <div className="mb-20">
                <h1 className="text-5xl font-bold mb-8 text-[#E9550C] text-center ">
                  {/* Qui sommes-nous */}
                  {t("WhoWeAre.title")}
                </h1>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Image à gauche */}
                  <div className="relative h-[400px] rounded-lg overflow-hidden">
                    <Image
                      src="/bg-about.png"
                      alt=/*"AlphaBonus Team"*/ {t("WhoWeAre.altImage")}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Texte à droite */}
                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed text-gray-700">
                      {t("WhoWeAre.p1")}
                    </p>
                    <p className="text-lg leading-relaxed text-gray-700">
                      {t("WhoWeAre.p2")}
                    </p>
                    <p className="text-lg leading-relaxed text-gray-700">
                      {t("WhoWeAre.p3")}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>

            {/* Vision & Valeurs */}
            <FadeInSection>
              <div className="mb-20">
                {/* SECTION VISION */}
                <div className="mb-20 animate-slideInFromLeft">
                  <h2 className="text-4xl font-bold text-[#E9550C] mb-4 flex items-center justify-center gap-x-4">
                    {t("Vision.title")}
                  </h2>

                  <p className="text-lg text-gray-700">{t("Vision.text")}</p>
                </div>

                {/* SECTION VALEURS (PLACÉE EN BAS DE VISION) */}
                <div className="animate-slideInFromRight">
                  {/* Titre Valeurs + texte horizontal */}
                  <div className="flex flex-col items-center mb-6">
                    <h2 className="text-4xl font-bold text-[#E9550C] text-center mb-2">
                      {t("Values.title")}
                    </h2>

                    <p className="text-gray-700 text-lg text-center">
                      {t("Values.subtitle")}
                    </p>
                  </div>

                  {/* Cartes des valeurs (4 cartes en grille) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      {
                        title: t("Values.items.excellence.title"),
                        desc: t("Values.items.excellence.desc"),
                        icon: <FiStar size={50} className="text-[#E9550C]" />,
                      },
                      {
                        title: t("Values.items.proximity.title"),
                        desc: t("Values.items.proximity.desc"),
                        icon: <FiUsers size={50} className="text-[#E9550C]" />,
                      },
                      {
                        title: t("Values.items.innovation.title"),
                        desc:t("Values.items.innovation.desc"),
                        icon: <FiCpu size={50} className="text-[#E9550C]" />,
                      },
                      {
                        title: t("Values.items.engagement.title"),
                        desc: t("Values.items.engagement.desc"),
                        icon: (
                          <FiCheckCircle size={50} className="text-[#E9550C]" />
                        ),
                      },
                    ].map((valeur, idx) => (
                      <FlipCard
                        key={idx}
                        title={valeur.title}
                        desc={valeur.desc}
                        icon={valeur.icon}
                      />
                    ))}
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
                <h3 className="text-3xl font-bold mb-4">{t("WhyUs.title")}</h3>
                <p className="text-lg leading-relaxed">{t("WhyUs.text")}</p>
              </div>
            </FadeInSection>
          </div>
        </section>
      </main>
    </section>
  );
}

function FlipCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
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
        <div className="flip-front bg-blue-50 border-l-4 border-orange-500 rounded-lg p-5 flex items-center justify-center gap-4">
          <div className="text-[#E9550C]">{icon}</div>
          <h4 className="text-lg font-semibold text-blue-700">{title}</h4>
        </div>

        {/* Back */}
        <div className="flip-back bg-white border rounded-lg p-4 shadow-md flex items-center justify-center">
          <p className="text-gray-700 text-base text-center leading-snug">
            {desc}
          </p>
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
