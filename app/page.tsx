"use client";

import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Page() {
  return (
    <main className="w-full overflow-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="background">
        <div className="max-w-5xl mx-auto p-8">
          <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fadeInUp">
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
            <Link href="/services">
              <Button
                className="text-white px-8 py-6 text-lg rounded-lg animate-pulse-glow"
                style={{ backgroundColor: "#E9550C" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d64a0b")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#E9550C")
                }
              >
                DÉCOUVRIR NOS SERVICES
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
