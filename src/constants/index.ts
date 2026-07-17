/** Static, non-content configuration shared across the app. */

export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://sanyamchandak.dev';

export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';

export const SITE = {
  name: 'Sanyam Chandak',
  shortName: 'Sanyam Chandak',
  title: 'Sanyam Chandak — Java Backend Developer & Spring Boot Engineer',
  description:
    'Interactive engineering profile of Sanyam Chandak — a Java Backend Developer building scalable Spring Boot REST services and optimized data layers.',
} as const;

/** localStorage key for the persisted theme preference. */
export const THEME_STORAGE_KEY = 'scp-theme';
