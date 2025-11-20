"use client"

import Link from "next/link"
import Contact from './contact/page';

export default function Footer() {
return (
    <footer className="w-full text-white py-12" style={{ backgroundColor: "#334C7D" }}>
    <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
        <div>
            <div className="flex items-center gap-2 mb-4">
                <img
            src="/logo.webp"
            alt="Logo d'entreprise"
            className="h-10 md:h-12"
                />
            </div>
            <p className="text-white text-sm">
            Votre partenaire de confiance pour l&apos;investissement et la croissance au Maroc
            </p>
        </div>

          {/* Navigation Links */}
        <div>
            <h4 className="font-semibold mb-4 text-orange-500">Navigation</h4>
            <ul className="space-y-2 text-sm text-white">
                {[
                ["accueil", "Accueil"],
                ["about", "À propos"],
                ["services", "Services"],
                ["abl", "Alpha Lab"],
                ["contact", "Contact"],
                ].map(([id, label]) => (
                <li key={id}>
                    <button
                    type="button"
                    onClick={() => {
                        const el = document.getElementById(id);
                        if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                        } else {
                        // window.location.href = `/` + id; // <-- décommenter si tu as une page dédiée
                        }
                    }}
                    className="hover:text-orange-500 transition-colors"
                    >
                    {label}
                    </button>
                </li>
                ))}
            </ul>
        </div>

          {/* Services Links */}
        <div>
            <h4 className="font-semibold mb-4 text-orange-500">Services</h4>
            <ul className="space-y-2 text-sm text-white">
            <li>
                <Link href="/services/investment" className="hover:text-orange-500 transition-colors">
                Investissement
                </Link>
            </li>
            <li>
                <Link href="/services/digital" className="hover:text-orange-500 transition-colors">
                Digitale
                </Link>
            </li>
            <li>
                <Link href="/services/training" className="hover:text-orange-500 transition-colors">
                Formation
                </Link>
            </li>
            <li>
                <Link href="/services/recruitment" className="hover:text-orange-500 transition-colors">
                Recrutement
                </Link>
            </li>
            </ul>
        </div>

          {/* Contact Information */}
        <div>
            <h4 className="font-semibold mb-4 text-orange-500">Contact</h4>
            <ul className="space-y-2 text-sm text-white">
            <li>
                Email:{" "}
                <a href="mailto:contact@abonus.ma" className="text-orange-500 hover:underline">
                contact@abonus.ma
                </a>
            </li>
            <li>
                Tel:{" "}
                <a href="tel:+212622859593" className="text-orange-500 hover:underline">
                +212 622 859 593
                </a>
            </li>
            <li>Maroc</li>
            </ul>
        </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-8 text-center text-white text-sm">
        <p>&copy; 2025 AlphaBonus. Tous droits réservés.</p>
        </div>
    </div>
    </footer>
)
}
