import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // La liste de toutes tes langues
locales: ['fr', 'en', 'ar'],

  // La langue par défaut si l'utilisateur arrive sans préférence
defaultLocale: 'fr'
});

export const config = {
  // Ignore les fichiers internes de Next.js et les images
matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};