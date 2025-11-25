import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import Navigation from "@/components/navigation";

// Configuration des fonts
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

// <CHANGE> Métadonnées SEO personnalisées pour AlphaBonus
export const metadata: Metadata = {
  title: "AlphaBonus - Partenaire de Confiance pour l'Investissement au Maroc",
  description:
    "Accompagner et développer vos projets au Maroc. Direction d'investissement, transformation digitale, formation et recrutement stratégique.",
};

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Récupérer les traductions pour les envoyer au client
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`font-sans antialiased m-0 p-0`}>
        {/* Les pages (children) se rendront ici */}
        <NextIntlClientProvider messages={messages}>
          <Navigation />
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
