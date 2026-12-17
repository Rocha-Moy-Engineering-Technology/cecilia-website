import type { Locale } from '../types/site';

export const LOCALES: readonly Locale[] = ['en', 'es', 'pt'];
export const LANGUAGE_NAMES = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
} as const;
export const SITE = {
  origin: 'https://mariacecilia.app',
  base: '/',
  webApp: 'https://cecilia-web-production.up.railway.app/',
  iosAppStore: 'https://apps.apple.com/app/id6824284529',
  androidInvite: 'https://appdistribution.firebase.dev/i/650e791b9c851d73',
} as const;
// Owner-verified privacy policy facts (2026-11-29); every locale reads them here.
export const PRIVACY = {
  path: 'privacy/',
  controller: 'Pedro Moy',
  contact: 'phrmoy@gmail.com',
  effective: '2026-11-29',
} as const;
