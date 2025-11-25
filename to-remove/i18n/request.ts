import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  // 1. On récupère la locale demandée par l'URL
  let locale = await requestLocale;

  // 2. Vérification de sécurité :
  // Si la locale est vide OU si elle n'est pas dans ta liste ['en', 'fr', 'ar']
if (!locale || !(routing.locales as readonly string[]).includes(locale)) {    locale = routing.defaultLocale;
  }

  // 3. DEBUG : Regarde ton terminal (pas la console du navigateur)
  // Cela t'affichera quelle langue le serveur essaie de charger
  console.log("Langue chargée :", locale);

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});