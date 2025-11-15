"use client"

import Link from "next/link"
import Contact from './contact/page';

export default function Footer() {
return (
    <footer className="w-full text-white py-12" style={{ backgroundColor: "#4E6182" }}>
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
            <p className="text-gray-400 text-sm">
            Votre partenaire de confiance pour l investissement et la croissance au Maroc
            </p>
        </div>

          {/* Navigation Links */}
        <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
            <li>
                <Link href="/" className="hover:text-orange-500 transition-colors">
                Accueil
                </Link>
            </li>
            <li>
                <Link href="/about" className="hover:text-orange-500 transition-colors">
                À propos
                </Link>
            </li>
            <li>
                <Link href="/services" className="hover:text-orange-500 transition-colors">
                Services
                </Link>
            </li>
            <li>
                <Link href="/alpha-lab" className="hover:text-orange-500 transition-colors">
                Alpha Lab
                </Link>
            </li>

            <li>
                <Link href="/contact" className="hover:text-orange-500 transition-colors">
                Contact
                </Link>
            </li>
            </ul>
        </div>

          {/* Services Links */}
        <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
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
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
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
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; 2025 AlphaBonus. Tous droits réservés.</p>
        </div>
    </div>
    </footer>
)
}
