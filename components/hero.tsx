"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // trigger on next frame (safer than immédiat setState)
    let rafId: number | null = null;
    const tId = setTimeout(() => {
      rafId = requestAnimationFrame(() => setIsVisible(true));
    }, 20); // petit délai pour laisser le CSS se charger

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(tId);
    };
  }, []);

  return (
    <section
      id="accueil"
      className="w-full pt-32 pb-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/bg-hero.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`${isVisible ? "animate-slideInFromLeft" : "opacity-0"}`}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6 text-white">
              Bienvenue à{" "}
              <span className="text-orange-400">Alpha Bonus Lab</span>
            </h1>
            <p className="text-xl text-white mb-8 leading-relaxed">
              Nous innovons pour créer des solutions exceptionnelles qui
              transforment votre vision en réalité.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors animate-pulse-glow"
              >
                Nous contacter
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 border-2 border-blue-400 text-white rounded-lg font-semibold hover:bg-blue-400 hover:text-white transition-colors"
              >
                Découvrir nos services
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div
            className={`${
              isVisible ? "animate-slideInFromRight" : "opacity-0"
            }`}
          >
            <div className="bg-gradient-to-br from-orange-500 to-blue-500 rounded-2xl h-96 flex items-center justify-center overflow-hidden shadow-2xl">
              <img
                src="/innovation-lab-technology-abstract.jpg"
                alt="Alpha Bonus Lab"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
