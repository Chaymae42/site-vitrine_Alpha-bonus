"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { setLocaleCookie } from "@/app/actions/set-locale";

// Définition des langues et des drapeaux (SVG)
const languages = [
  {
    code: "fr",
    label: "FR",
    name: "Français",
    flag: (
      <svg viewBox="0 0 640 480" className="w-6 h-4 shadow-sm rounded-sm">
        <path fill="#fff" d="M0 0h640v480H0z" />
        <path fill="#002395" d="M0 0h213.3v480H0z" />
        <path fill="#ed2939" d="M426.7 0h213.3v480H426.7z" />
      </svg>
    ),
  },
  {
    code: "en",
    label: "EN",
    name: "English",
    flag: (
      <svg viewBox="0 0 640 480" className="w-6 h-4 shadow-sm rounded-sm">
        <path fill="#012169" d="M0 0h640v480H0z" />
        <path
          fill="#FFF"
          d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"
        />
        <path
          fill="#C8102E"
          d="M424 294l216 162v24H452L240 320 28 480H0v-4l208-156-48-36L0 404V234h640v170h-4l-212-110zM640 64v4l-208 156 48 36L640 76V246H0V76h4l212 110-216-162V0h188l212 160L400 0h188l52 40z"
        />
        <path
          fill="#FFF"
          d="M254 221h132v38H254zM221 176V0h38v176zM221 480V258h38v222zM0 221h176v38H0zM480 221h160v38H480z"
        />
        <path
          fill="#C8102E"
          d="M273 240h132v38H273zM240 176V0h38v176zM240 480V258h38v222zM0 240h176v38H0zM480 240h160v38H480z"
        />
        <path fill="#FFF" d="M0 200h640v80H0zM280 0h80v480h-80z" />
        <path fill="#C8102E" d="M0 210h640v60H0zM290 0h60v480h-60z" />
      </svg>
    ),
  },
  {
    code: "ar",
    label: "AR",
    name: "العربية",
    flag: (
      <svg viewBox="0 0 640 480" className="w-6 h-4 shadow-sm rounded-sm">
        <path fill="#007a3d" d="M0 0h640v480H0z" />
        <path
          fill="#fff"
          d="M250.6 348c-8.8-8-19.6-11.6-32.3-9.5-5.5.9-10.3 3.3-14.8 6.5-12.7 9-27.1 14.2-43.1 12.8-13.3-1.2-24-7.5-31.9-18.1-1.2-1.6-1.5-2-3.1-2-10 0-20.1 0-30.1.1 1.7 1.8 3.5 3.6 5.1 5.5 13.9 15.6 32.5 24 53.4 23.3 12.7-.4 24.3-5.2 34.5-13 3.6-2.8 6.7-4.4 11.4-4.8 6.2-.5 11.4 1.4 16.2 5.5 10.8 9.2 23.6 14.5 37.8 15.6 15.7 1.3 29.3-3.6 40.7-14.7 1.3-1.3 3.2-3.2 2.7-5.3-.5-2-2.7-2.6-4.5-3.3-6.1-2.2-12.3-4.1-18.6-5.8-9.4-2.6-18.7-2.2-27.4 2.8-5 2.8-9.4 6.6-14 10-10.4 7.6-21.6 11.7-34.6 10.9-12.8-.7-23.7-5.9-32.5-14.9-1.3-1.3-2.6-2.6-4.9-3.4zm108.3-22.3c2.7-3.7 4.9-6.3 6.6-9.1 2.3-3.7 3.8-7.9 2-12.4-2.2-5.4-6.8-6.9-11.7-4.5-4.4 2.1-7.2 5.9-9.5 9.9-2 3.6-4.6 6.9-6.9 10.3-4 6-9.5 10.3-16.3 12.3-6.5 2-13.1 2.8-19.9 1.7-1.3-.2-3.2.9-3.9 1.9-.9 1.3.1 3.2 1 4.5 2.2 3.2 5.5 4.3 9.1 4.6 7.4.7 14.2-.9 20.6-4.5 5.5-3.1 9.8-7.7 13.5-12.8 2.2-2.9 4-6.2 6.5-10.2 1.3 4.2 1.8 7.5 3.5 10.3 3.5 5.8 8.6 9.4 15.3 10.2 7.1.9 13.4-1.3 19-5.4 1.5-1.1 2.7-2.6 4.1-3.9-6.5-.5-12.5.5-17.8-3.1-5.7-4-8.7-9.3-11.2-15.2zm-97-76.8c3.2-1.7 5.7-4.1 7.2-7.5 1.5-3.3.9-6.4-1.3-9.1-3.6-4.3-9.5-2.8-11.1 2.7-1.4 5.2 1.9 10.3 5.2 13.9zm50.6 7c3.9-1.9 5.8-4.9 6.2-9 .4-3.6-1.5-6.3-4.5-8.1-3.6-2.2-8.5-.7-10.2 3.1-1.7 3.7.3 9.2 4.1 11.9 1.3.9 2.8 1.5 4.4 2.1zm-80.4-1.4c3.6-1.9 5.8-4.9 6.2-8.9.4-3.5-1.3-6.1-4.3-8-3.6-2.2-8.4-.9-10.2 2.8-1.9 3.8.3 9.3 4.1 12 1.5.9 2.9 1.5 4.2 2.1zm52.4-30.7c3.2-1.8 5.4-4.2 6.8-7.6 1.4-3.3.7-6.3-1.6-9-3.5-4.2-9.4-2.7-11 2.8-1.4 5.2 2 10.3 5.8 13.8zm27.2-2.1c3.5-1.9 5.6-4.7 6.3-8.6.6-3.6-1-6.4-4-8.3-3.6-2.3-8.6-1-10.5 2.7-1.9 3.8.1 9.4 4.1 12.1 1.4.9 2.7 1.4 4.1 2.1z"
        />
      </svg>
    ),
  },
];

export default function LocaleSwitcher({
  currentLocale,
}: {
  currentLocale: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  // Fermer le menu si on clique ailleurs
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Trouver la langue actuelle dans notre liste
  const currentLang = languages.find((l) => l.code === currentLocale) || languages[0];

  function handleSelect(newLocale: string) {
    setIsOpen(false); // Fermer le menu
    if (newLocale === currentLocale) return;

    startTransition(async () => {
      await setLocaleCookie(newLocale);
      router.refresh();
    });
  }

  return (
    <div className="relative z-50" ref={menuRef}>
      {/* BOUTON PRINCIPAL (Visible tout le temps) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className="flex items-center gap-2 px-2 py-1 bg-transparent hover:opacity-80 transition-opacity"
        aria-label="Changer la langue"
      >
        {/* Drapeau */}
        <span className="shrink-0">{currentLang.flag}</span>
        
        {/* Texte (Code FR, EN, AR) - Texte Blanc (ou changer text-white si fond clair) */}
        <span className="text-white font-medium uppercase text-sm">
          {currentLang.label}
        </span>

        {/* Flèche SVG personnalisée (Chevron vers le bas) */}
        <svg
          className={`w-3 h-3 text-white transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* MENU DÉROULANT (Visible au clic) */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-40 bg-white rounded-md shadow-lg overflow-hidden py-1 border border-gray-100 animate-in fade-in zoom-in-95 duration-100">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={`flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                currentLocale === lang.code
                  ? "text-blue-600 font-semibold bg-blue-50"
                  : "text-gray-700"
              }`}
            >
              {/* Drapeau dans le menu */}
              <span className="shrink-0">{lang.flag}</span>
              {/* Nom complet de la langue dans le menu */}
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}