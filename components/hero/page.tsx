"use client";

import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="accueil">
      <main className="w-full overflow-hidden">
        {/* Hero Section */}
        <section className="background">
          <div className="max-w-5xl mx-auto p-8">
            <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto mt-16">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fadeInUp" style={{ lineHeight: '1.4' }}>
                Accompagner et Développer Vos Projets au Maroc, de A à Z
              </h1>
              <p className="text-lg md:text-xl text-white mb-8 animate-slideInFromLeft">
                Votre Partenaire de Confiance pour l&apos;Investissement et la
                Croissance au Maroc
              </p>
              <p className="text-base md:text-lg text-gray-200 mb-12 animate-slideInFromRight">
                Découvrez notre Accompagnement End-to-End des Investisseurs
                Marocains et Internationaux
              </p>
              <Button
                onClick={scrollToServices}
  className="px-8 py-6 text-lg rounded-lg border-2 border-orange-600 text-orange-600 bg-transparent hover:bg-orange-600 hover:text-white transition-all duration-300"
>
                DÉCOUVRIR NOS SERVICES
              </Button>
            </div>
          </div>
        </section>
      </main>
    </section>
  );
};

export default Hero;
