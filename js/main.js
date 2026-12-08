import { AGENCY_CONFIG } from './config.js';
import { FLEET_CARS } from './cars.js';
import { AGENCY_SERVICES } from './services.js';
import { TRANSLATIONS } from './translations.js';
import {
  toISODate,
  isPastDate,
  calculateRentalDays,
  getLocationLabel,
  isWhatsAppConfigured,
  isPhoneConfigured,
  isEmailConfigured,
  isTextConfigured,
  calculatePricingBreakdown,
  buildBookingWhatsAppUrl,
  buildServiceWhatsAppUrl
} from './booking.js';

const LANG_STORAGE_KEY = 'ta3n_lang';
const SUPPORTED_LANGS = ['en', 'fr', 'ar'];
const LANG_DISPLAY_LABELS = {
  en: 'EN',
  fr: 'FR',
  ar: 'AR'
};

function isValidLanguage(code) {
  return SUPPORTED_LANGS.includes(code);
}

function getDefaultLanguage() {
  return isValidLanguage(AGENCY_CONFIG.defaultLanguage) ? AGENCY_CONFIG.defaultLanguage : 'en';
}

function getStoredLanguage() {
  const fallback = getDefaultLanguage();
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLanguage(saved)) {
      return saved;
    }
    if (saved !== null) {
      window.localStorage.setItem(LANG_STORAGE_KEY, fallback);
    }
  } catch (_) {
    // Ignore storage access restrictions
  }
  return fallback;
}

function saveLanguage(lang) {
  if (!isValidLanguage(lang)) return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (_) {
    // Ignore storage access restrictions
  }
}

function formatWithUnit(template, days, t) {
  const unit = days === 1 ? t.units.day : t.units.days;
  return template.replace('{days}', String(days)).replace('{unit}', unit);
}

const state = {
  lang: getStoredLanguage(),
  activeFilter: 'all',
  showAllCars: false,
  showFleetFilters: false,
  showExtraBooking: false,
  showExtraServices: false,
  showWhatsAppWarning: false,
  customReturnLocation: false,
  carOffset: 0,
  reviewOffset: 0,
  rentalDays: 3,
  hasActiveSearch: false,
  locationCustomized: false,
  pickupDateCustomized: false,
  returnDateCustomized: false,
  activeModalCarId: null,
  activeServiceId: null,
  selectedExtraIds: [],
  booking: {
    pickupLocation: AGENCY_CONFIG.locations[0].id,
    returnLocation: AGENCY_CONFIG.locations[0].id,
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00',
    returnTime: '10:00',
    vehicleType: 'all'
  }
};

const ICONS = {
  car: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 13l2.2-5.4A2 2 0 0 1 8.1 6.4h7.8a2 2 0 0 1 1.9 1.2L20 13v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Z" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/><circle cx="7.5" cy="13.2" r="1.1" fill="currentColor"/><circle cx="16.5" cy="13.2" r="1.1" fill="currentColor"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="3" stroke="currentColor" stroke-width="1.85"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M9 14.5l2 2 4-4" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  driver: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.85"/><path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><path d="M8.5 5.5h7" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/></svg>`,
  delivery: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21Z" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.85"/></svg>`,
  pickup: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h11M11 7l5 5-5 5M20 5v14" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.85"/><path d="M8.5 12.2l2.4 2.4 4.8-5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  key: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="8" cy="14" r="4" stroke="currentColor" stroke-width="1.85"/><path d="M11.2 11.2L19 3.5M16 6.5l2.5 2.5M14 8.5l2 2" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  seats: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="7.5" r="3" stroke="currentColor" stroke-width="1.85"/><path d="M4 19.5a5 5 0 0 1 10 0M16.5 11a2.5 2.5 0 1 0 0-5M17.5 14a4 4 0 0 1 3 4.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  doors: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 20V6a2 2 0 0 1 2-2h7l5 5v11H5Z" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/><path d="M5 12h14M10 15h2.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="2" stroke="currentColor" stroke-width="1.85"/><circle cx="12" cy="6" r="2" stroke="currentColor" stroke-width="1.85"/><circle cx="18" cy="6" r="2" stroke="currentColor" stroke-width="1.85"/><circle cx="6" cy="18" r="2" stroke="currentColor" stroke-width="1.85"/><circle cx="12" cy="18" r="2" stroke="currentColor" stroke-width="1.85"/><path d="M6 8v8M12 8v8M18 8v4H6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  fuel: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-2.5-2.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ac: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  luggage: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="2.5" stroke="currentColor" stroke-width="1.85"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M9 12v4M15 12v4" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  star: `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.8l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.6l-5 2.6.9-5.6-4-3.9 5.6-.8L10 1.8Z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.13.65-.08.18-.21.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.13.07.72-.17 1.4z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.9Z" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.85"/><path d="M3 7.5l9 5.8 9-5.8" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.85"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.85"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21h3.1Z"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.15 15.7a6.34 6.34 0 0 0 10.86 4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.19-4.56Z"/></svg>`
};

/* Illustrations SVG vectorielles multi-tons fidèles à la maquette pour Nos Services */
const SERVICE_ICONS = {
  car: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <ellipse cx="32" cy="51" rx="22" ry="4" fill="#BAE6FD"/>
    <path d="M10 34l4.8-11.2A5.5 5.5 0 0 1 19.9 19h24.2a5.5 5.5 0 0 1 5.1 3.8L54 34v10a2.5 2.5 0 0 1-2.5 2.5h-4a2.5 2.5 0 0 1-2.5-2.5v-2.2H19V44a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 10 44V34Z" fill="#0059BD"/>
    <path d="M10 36h44v6.2H10V36Z" fill="#092855" fill-opacity="0.34"/>
    <path d="M19.8 22.2l-3.6 8.8h31.6l-3.6-8.8a2.2 2.2 0 0 0-2-1.4H21.8a2.2 2.2 0 0 0-2 1.4Z" fill="#E0F2FE"/>
    <path d="M21 22.2h12l-4 8.8h-9.2l1.2-8.8Z" fill="#FFFFFF" fill-opacity="0.55"/>
    <path d="M14 35.5c0-1.4 1.1-2.5 2.5-2.5h4.2a2.5 2.5 0 0 1 0 5h-4.2A2.5 2.5 0 0 1 14 35.5Z" fill="#FFFFFF"/>
    <path d="M40.8 35.5a2.5 2.5 0 0 1 2.5-2.5h4.2a2.5 2.5 0 0 1 0 5h-4.2a2.5 2.5 0 0 1-2.5-2.5Z" fill="#FFFFFF"/>
    <rect x="25" y="34" width="14" height="3.2" rx="1.6" fill="#009DE0"/>
    <path d="M17 41.8h30" stroke="#7DD3FC" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  calendar: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <ellipse cx="30" cy="54" rx="20" ry="3.6" fill="#BAE6FD"/>
    <rect x="9" y="13" width="42" height="38" rx="8" fill="#FFFFFF" stroke="#0059BD" stroke-width="2.5"/>
    <path d="M9 21a8 8 0 0 1 8-8h26a8 8 0 0 1 8 8v5H9v-5Z" fill="#0059BD"/>
    <path d="M11 19a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v2H11v-2Z" fill="#009DE0" fill-opacity="0.45"/>
    <rect x="18" y="8" width="4.5" height="9" rx="2.2" fill="#092855"/>
    <rect x="38" y="8" width="4.5" height="9" rx="2.2" fill="#092855"/>
    <rect x="16" y="31" width="7" height="6" rx="1.6" fill="#BAE6FD"/>
    <rect x="26.5" y="31" width="7" height="6" rx="1.6" fill="#7DD3FC"/>
    <rect x="16" y="40" width="7" height="6" rx="1.6" fill="#E0F2FE"/>
    <circle cx="46" cy="43" r="11" fill="#16BE59" stroke="#FFFFFF" stroke-width="2.5"/>
    <path d="M41.3 43.3l3.2 3.2 6.3-6.6" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  driver: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <ellipse cx="32" cy="56" rx="20" ry="3.5" fill="#BAE6FD"/>
    <path d="M13 52c0-9.4 8.4-16 19-16s19 6.6 19 16H13Z" fill="#0059BD"/>
    <path d="M32 36c10.6 0 19 6.6 19 16H32V36Z" fill="#092855" fill-opacity="0.32"/>
    <path d="M27.5 36l4.5 13 4.5-13H27.5Z" fill="#FFFFFF"/>
    <path d="M30.5 38l1.5 9 1.5-9-1.5-2-1.5 2Z" fill="#009DE0"/>
    <circle cx="32" cy="24" r="9.5" fill="#FCD5B5" stroke="#092855" stroke-width="2.2"/>
    <path d="M20 18.5c2-6.2 6.4-9 12-9s10 2.8 12 9H20Z" fill="#092855"/>
    <path d="M18.5 19h27" stroke="#009DE0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="32" cy="14" r="1.8" fill="#BAE6FD"/>
  </svg>`,

  plane: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M10 51h44" stroke="#93C5FD" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>
    <path d="M51.5 16.5c2.4 1.6 2.2 5-.4 6.9l-12 8.2 4.2 15-4.1 2.8-7.6-12.2-9.2 6.2-.5 5.8-3.7 2.5-2.9-7.1-7.1-2.9 2.5-3.7 5.8-.5 6.2-9.2-12.2-7.6 2.8-4.1 15 4.2 8.2-12c1.9-2.6 5.3-2.8 6.9-.4Z" fill="#0059BD"/>
    <path d="M35 28l13-9.5" stroke="#009DE0" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="48" cy="14" r="5" fill="#16BE59" stroke="#FFFFFF" stroke-width="2"/>
  </svg>`,

  delivery: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <ellipse cx="32" cy="55" rx="16" ry="3.5" fill="#BAE6FD"/>
    <path d="M32 54s16-13.8 16-26a16 16 0 1 0-32 0c0 12.2 16 26 16 26Z" fill="#0059BD"/>
    <path d="M32 12a16 16 0 0 1 16 16c0 12.2-16 26-16 26V12Z" fill="#009DE0" fill-opacity="0.3"/>
    <circle cx="32" cy="27" r="10.5" fill="#FFFFFF"/>
    <path d="M25.5 29l1.8-4.2a2 2 0 0 1 1.9-1.2h5.6a2 2 0 0 1 1.9 1.2l1.8 4.2v2.6a1 1 0 0 1-1 1H26.5a1 1 0 0 1-1-1V29Z" fill="#16BE59"/>
    <circle cx="28.5" cy="29.5" r="1.2" fill="#FFFFFF"/>
    <circle cx="35.5" cy="29.5" r="1.2" fill="#FFFFFF"/>
  </svg>`,

  pickup: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <ellipse cx="32" cy="54" rx="18" ry="3.5" fill="#BAE6FD"/>
    <circle cx="23" cy="27" r="11" fill="#E0F2FE" stroke="#0059BD" stroke-width="3"/>
    <circle cx="23" cy="27" r="4" fill="#092855"/>
    <path d="M34 27h19v6h-5v5h-6v-5h-8v-6Z" fill="#009DE0" stroke="#0059BD" stroke-width="2" stroke-linejoin="round"/>
    <path d="M40 44l6 6 9-9" stroke="#16BE59" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

/* Illustrations SVG vertes multi-tons pour "Pourquoi nous choisir" */
const WHY_ICONS = {
  sparkle: `<svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <path d="M30 6l5.4 4.6 7-.6 2.8 6.4 6.2 3.2-1.1 7 3.7 6-3.7 6 1.1 7-6.2 3.2-2.8 6.4-7-.6L30 54l-5.4-4.6-7 .6-2.8-6.4-6.2-3.2 1.1-7-3.7-6 3.7-6-1.1-7 6.2-3.2 2.8-6.4 7 .6L30 6Z" fill="#16BE59"/>
    <circle cx="30" cy="30" r="14" fill="#12A34C"/>
    <path d="M30 19l3.1 6.4 7 1-5.1 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-4.9 7-1L30 19Z" fill="#FFFFFF"/>
  </svg>`,

  shield: `<svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <path d="M30 7l18 7.5V29c0 11.4-7.6 19.8-18 24-10.4-4.2-18-12.6-18-24V14.5L30 7Z" fill="#16BE59"/>
    <path d="M30 11.5l13.5 5.6V29c0 8.8-5.6 15.6-13.5 19.3V11.5Z" fill="#12A34C"/>
    <path d="M22.5 30.5l5.2 5.2 10.5-11" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  tag: `<svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <path d="M49.5 32.2L32.2 49.5a4.5 4.5 0 0 1-6.4 0L10.5 34.2V13a2.5 2.5 0 0 1 2.5-2.5h21.2l15.3 15.3a4.5 4.5 0 0 1 0 6.4Z" fill="#16BE59"/>
    <path d="M49.5 32.2L32.2 49.5a4.5 4.5 0 0 1-6.4 0L18 41.7l20.2-20.2 11.3 10.7Z" fill="#12A34C"/>
    <circle cx="20.5" cy="20.5" r="4" fill="#FFFFFF"/>
    <path d="M26 35l10-10" stroke="#BBF7D0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="27" cy="26" r="2" fill="#FFFFFF"/>
    <circle cx="35" cy="34" r="2" fill="#FFFFFF"/>
  </svg>`,

  headset: `<svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <path d="M12 31a18 18 0 0 1 36 0" stroke="#16BE59" stroke-width="5" stroke-linecap="round"/>
    <rect x="9" y="29" width="9" height="15" rx="4.5" fill="#16BE59"/>
    <rect x="42" y="29" width="9" height="15" rx="4.5" fill="#12A34C"/>
    <path d="M46 42c0 5-5 8-12 8h-3" stroke="#12A34C" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="26" y="47" width="8" height="5" rx="2.5" fill="#047857"/>
    <circle cx="30" cy="29" r="6" fill="#BBF7D0"/>
    <path d="M27.5 29l1.8 1.8 3.4-3.6" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

/* Illustrations SVG bleues pour les 4 étapes de la route */
const STEP_ICONS = {
  car: SERVICE_ICONS.car,
  calendar: SERVICE_ICONS.calendar,
  check: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="22" fill="#0059BD"/>
    <circle cx="32" cy="32" r="16" fill="#009DE0" fill-opacity="0.45"/>
    <path d="M22.5 32.5l6.5 6.5 13-13.5" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  key: SERVICE_ICONS.pickup
};

function getNestedTranslation(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function applyThemeAndBranding() {
  const root = document.documentElement;
  const theme = AGENCY_CONFIG.theme || {};

  if (theme.primaryColor) {
    root.style.setProperty('--brand-primary', theme.primaryColor);
    root.style.setProperty('--navy-800', theme.primaryColor);
  }
  if (theme.primaryDarkColor) {
    root.style.setProperty('--navy-950', theme.primaryDarkColor);
  }
  if (theme.secondaryColor) {
    root.style.setProperty('--brand-secondary', theme.secondaryColor);
    root.style.setProperty('--blue-600', theme.secondaryColor);
  }
  if (theme.accentColor) {
    root.style.setProperty('--brand-accent', theme.accentColor);
    root.style.setProperty('--cyan-400', theme.accentColor);
  }
  if (theme.buttonColor) {
    root.style.setProperty('--brand-button', theme.buttonColor);
    root.style.setProperty('--green-500', theme.buttonColor);
    if (theme.buttonColor.toLowerCase() !== '#16be59' && theme.buttonColor.toLowerCase() !== '#19c35b') {
      root.style.setProperty('--btn-wa-start', theme.buttonColor);
      root.style.setProperty('--btn-wa-end', theme.buttonColor);
    }
  }
  if (theme.fontArabic) {
    root.style.setProperty('--font-ar', theme.fontArabic);
  }
  if (theme.fontLatin) {
    root.style.setProperty('--font-latin', theme.fontLatin);
  }

  const branding = AGENCY_CONFIG.branding || {};
  const faviconEl = document.getElementById('site-favicon');
  if (faviconEl && branding.favicon) {
    faviconEl.setAttribute('href', branding.favicon);
  }

  const headerLink = document.getElementById('header-brand-link');
  if (headerLink) {
    headerLink.setAttribute('aria-label', AGENCY_CONFIG.brandName);
  }

  const headerLogo = document.getElementById('header-brand-logo');
  if (headerLogo) {
    if (branding.logo) headerLogo.setAttribute('src', branding.logo);
    headerLogo.setAttribute('alt', AGENCY_CONFIG.brandName);
  }

  const footerLogo = document.getElementById('footer-brand-logo');
  if (footerLogo) {
    if (branding.logoWhite) footerLogo.setAttribute('src', branding.logoWhite);
    footerLogo.setAttribute('alt', AGENCY_CONFIG.brandName);
  }

  const footerDesc = document.getElementById('footer-brand-desc');
  if (footerDesc) {
    footerDesc.textContent =
      branding.footerDescription?.[state.lang] ||
      branding.footerDescription?.en ||
      TRANSLATIONS[state.lang].footer.description;
  }
}

function applyWhatsAppLink(el, url) {
  if (!el) return;
  const t = TRANSLATIONS[state.lang];
  if (!url) {
    el.setAttribute('href', '#booking-form');
    el.setAttribute('aria-disabled', 'true');
    el.classList.add('is-wa-disabled');
    el.removeAttribute('target');
    el.setAttribute('title', t.booking.whatsappUnconfigured);
  } else {
    el.setAttribute('href', url);
    el.removeAttribute('aria-disabled');
    el.classList.remove('is-wa-disabled');
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
    el.removeAttribute('title');
  }
}

function getVisibleCars() {
  return FLEET_CARS.filter((c) => c.visible !== false);
}

function getFilteredCars() {
  const visible = getVisibleCars();
  if (state.activeFilter === 'all') {
    return visible;
  }
  if (state.activeFilter === 'automatic') {
    return visible.filter((c) => c.transmission === 'automatic');
  }
  return visible.filter((c) => c.category === state.activeFilter);
}

function getActiveServices() {
  return AGENCY_SERVICES.filter((s) => s.active !== false);
}

function getCarsPerPage() {
  if (window.innerWidth <= 960 && window.innerWidth >= 768) return 2;
  return 3;
}

function getReviewsPerPage() {
  if (window.innerWidth < 360) return 1;
  if (window.innerWidth <= 960 && window.innerWidth >= 768) return 2;
  return 3;
}

function initDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const returnDefault = new Date(tomorrow);
  returnDefault.setDate(tomorrow.getDate() + 3);

  state.booking.pickupDate = toISODate(tomorrow);
  state.booking.returnDate = toISODate(returnDefault);

  const pickupInput = document.getElementById('pickup-date');
  const returnInput = document.getElementById('return-date');
  pickupInput.min = toISODate(today);
  returnInput.min = state.booking.pickupDate;
  pickupInput.value = state.booking.pickupDate;
  returnInput.value = state.booking.returnDate;

  state.rentalDays = calculateRentalDays(
    state.booking.pickupDate,
    state.booking.returnDate,
    state.booking.pickupTime,
    state.booking.returnTime
  );
}

function populateSelects() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];

  const pickupSel = document.getElementById('pickup-location');
  const returnSel = document.getElementById('return-location');
  const modalPickupSel = document.getElementById('modal-pickup-location');
  const modalReturnSel = document.getElementById('modal-return-location');
  const serviceCitySel = document.getElementById('service-modal-city');
  const pickupTimeSel = document.getElementById('pickup-time');
  const returnTimeSel = document.getElementById('return-time');
  const modalPickupTimeSel = document.getElementById('modal-pickup-time');
  const modalReturnTimeSel = document.getElementById('modal-return-time');
  const vehicleTypeSel = document.getElementById('vehicle-type');

  const locationOptions = AGENCY_CONFIG.locations
    .map((loc) => `<option value="${loc.id}">${loc[lang] || loc.en || loc.fr}</option>`)
    .join('');

  pickupSel.innerHTML = locationOptions;
  returnSel.innerHTML = locationOptions;
  modalPickupSel.innerHTML = locationOptions;
  if (modalReturnSel) modalReturnSel.innerHTML = locationOptions;
  if (serviceCitySel) serviceCitySel.innerHTML = locationOptions;

  pickupSel.value = state.booking.pickupLocation;
  returnSel.value = state.booking.returnLocation;
  modalPickupSel.value = state.booking.pickupLocation;
  if (modalReturnSel) modalReturnSel.value = state.booking.returnLocation;
  if (serviceCitySel) serviceCitySel.value = state.booking.pickupLocation;

  const timeOptions = AGENCY_CONFIG.timeSlots
    .map((slot) => `<option value="${slot}">${slot}</option>`)
    .join('');

  pickupTimeSel.innerHTML = timeOptions;
  returnTimeSel.innerHTML = timeOptions;
  if (modalPickupTimeSel) modalPickupTimeSel.innerHTML = timeOptions;
  if (modalReturnTimeSel) modalReturnTimeSel.innerHTML = timeOptions;

  pickupTimeSel.value = state.booking.pickupTime;
  returnTimeSel.value = state.booking.returnTime;
  if (modalPickupTimeSel) modalPickupTimeSel.value = state.booking.pickupTime;
  if (modalReturnTimeSel) modalReturnTimeSel.value = state.booking.returnTime;

  const categories = ['all', 'economic', 'suv', 'automatic', 'luxury'];
  vehicleTypeSel.innerHTML = categories
    .map((cat) => `<option value="${cat}">${t.filters[cat]}</option>`)
    .join('');
  vehicleTypeSel.value = state.booking.vehicleType;
}

function getGeneralWhatsAppUrl() {
  return buildBookingWhatsAppUrl({
    lang: state.lang,
    car: null,
    pickupLocation: state.booking.pickupLocation,
    returnLocation: state.booking.returnLocation,
    pickupDate: state.booking.pickupDate,
    returnDate: state.booking.returnDate,
    pickupTime: state.booking.pickupTime,
    returnTime: state.booking.returnTime,
    days: state.rentalDays
  });
}

function formatDisplayDate(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return '';
  const parts = isoStr.split('-');
  if (parts.length !== 3) return isoStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function syncBookingPillDisplays() {
  const t = TRANSLATIONS[state.lang];
  const locDisplay = document.getElementById('pickup-location-display');
  const pickupDateDisplay = document.getElementById('pickup-date-display');
  const returnDateDisplay = document.getElementById('return-date-display');

  if (locDisplay) {
    const showLocValue = state.locationCustomized || state.hasActiveSearch;
    locDisplay.textContent = showLocValue
      ? getLocationLabel(state.booking.pickupLocation, state.lang)
      : t.booking.pickupLocation;
    locDisplay.classList.toggle('is-selected', showLocValue);
  }

  if (pickupDateDisplay) {
    const showPickupDate = (state.pickupDateCustomized || state.hasActiveSearch) && Boolean(state.booking.pickupDate);
    pickupDateDisplay.textContent = showPickupDate
      ? formatDisplayDate(state.booking.pickupDate)
      : t.booking.startDate;
    pickupDateDisplay.classList.toggle('is-selected', showPickupDate);
  }

  if (returnDateDisplay) {
    const showReturnDate = (state.returnDateCustomized || state.hasActiveSearch) && Boolean(state.booking.returnDate);
    returnDateDisplay.textContent = showReturnDate
      ? formatDisplayDate(state.booking.returnDate)
      : t.booking.endDate;
    returnDateDisplay.classList.toggle('is-selected', showReturnDate);
  }
}

function syncBookingExtrasToggleUI() {
  const t = TRANSLATIONS[state.lang];
  const toggleBtn = document.getElementById('booking-extra-toggle');
  const toggleLabel = document.getElementById('booking-extra-toggle-label');
  const optionsPanel = document.getElementById('booking-extra-options');
  if (!toggleBtn || !optionsPanel) return;

  optionsPanel.hidden = !state.showExtraBooking;
  toggleBtn.setAttribute('aria-expanded', String(state.showExtraBooking));
  const plusEl = toggleBtn.querySelector('.extra-toggle-plus');
  if (plusEl) plusEl.textContent = state.showExtraBooking ? '−' : '+';
  if (toggleLabel) {
    toggleLabel.textContent = state.showExtraBooking ? t.booking.fewerOptions : t.booking.moreOptions;
  }
}

function applyStaticTranslations() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const slogan = AGENCY_CONFIG.branding?.slogan?.[lang] || '';

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = slogan ? `${AGENCY_CONFIG.brandName} — ${slogan}` : t.meta.title;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', `${AGENCY_CONFIG.brandName} — ${t.meta.description}`);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', document.title);
  }
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) {
    const localeMap = { en: 'en_US', fr: 'fr_MA', ar: 'ar_MA' };
    ogLocale.setAttribute('content', localeMap[lang] || 'en_US');
  }

  applyThemeAndBranding();

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedTranslation(t, key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getNestedTranslation(t, key);
    if (typeof val === 'string') {
      el.setAttribute('aria-label', val);
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const val = getNestedTranslation(t, key);
    if (typeof val === 'string') {
      el.setAttribute('title', val);
    }
  });

  syncBookingExtrasToggleUI();
  syncBookingPillDisplays();

  document.querySelectorAll('#lang-switch [data-lang]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang');
    const fixedLabel = LANG_DISPLAY_LABELS[btnLang];
    if (fixedLabel && btn.textContent !== fixedLabel) {
      btn.textContent = fixedLabel;
    }
    const isSelected = btnLang === lang;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-label', isExpanded ? t.a11y.closeMenu : t.a11y.openMenu);
  }

  const headerWaBtn = document.getElementById('header-whatsapp-cta');
  if (headerWaBtn) {
    headerWaBtn.setAttribute('aria-label', t.nav.bookNow);
  }

  const waConfigured = isWhatsAppConfigured();
  const waWarningEl = document.getElementById('booking-wa-warning');
  if (waWarningEl) {
    waWarningEl.textContent = t.booking.whatsappUnconfigured;
    waWarningEl.hidden = waConfigured || !state.showWhatsAppWarning;
  }

  document.body.classList.toggle('has-floating-wa', waConfigured);
  syncFloatingWhatsAppVisibility();

  const generalWaUrl = getGeneralWhatsAppUrl();
  ['header-whatsapp-cta', 'mobile-whatsapp-cta', 'final-whatsapp-btn', 'floating-whatsapp'].forEach((id) => {
    applyWhatsAppLink(document.getElementById(id), generalWaUrl);
  });

  const waNumEl = document.getElementById('final-whatsapp-num');
  if (waNumEl) {
    if (waConfigured && isTextConfigured(AGENCY_CONFIG.whatsappDisplay)) {
      waNumEl.textContent = AGENCY_CONFIG.whatsappDisplay;
      waNumEl.hidden = false;
    } else {
      waNumEl.textContent = '';
      waNumEl.hidden = true;
    }
  }

  const phoneConfigured = isPhoneConfigured();
  const phoneBtn = document.getElementById('final-phone-btn');
  const phoneNumEl = document.getElementById('final-phone-num');
  if (phoneBtn) {
    if (phoneConfigured) {
      phoneBtn.href = `tel:${AGENCY_CONFIG.phoneNumber}`;
      phoneBtn.removeAttribute('aria-disabled');
      phoneBtn.classList.remove('is-wa-disabled');
      phoneBtn.removeAttribute('title');
    } else {
      phoneBtn.href = '#booking-form';
      phoneBtn.setAttribute('aria-disabled', 'true');
      phoneBtn.classList.add('is-wa-disabled');
      phoneBtn.setAttribute('title', t.booking.whatsappUnconfigured);
    }
  }
  if (phoneNumEl) {
    if (phoneConfigured && isTextConfigured(AGENCY_CONFIG.phoneDisplay)) {
      phoneNumEl.textContent = AGENCY_CONFIG.phoneDisplay;
      phoneNumEl.hidden = false;
    } else {
      phoneNumEl.textContent = '';
      phoneNumEl.hidden = true;
    }
  }
}

function syncFloatingWhatsAppVisibility() {
  const floatingWa = document.getElementById('floating-whatsapp');
  if (!floatingWa) return;
  if (!isWhatsAppConfigured()) {
    floatingWa.hidden = true;
    return;
  }
  if (window.innerWidth <= 767) {
    floatingWa.hidden = window.scrollY < 200;
  } else {
    floatingWa.hidden = false;
  }
}

function renderServiceCard(service, lang, t) {
  const title = service.title?.[lang] || service.title?.en || service.title?.fr || '';
  const desc = service.description?.[lang] || service.description?.en || service.description?.fr || '';
  const waUrl = buildServiceWhatsAppUrl(service, lang);
  const waAria = `${title} — ${t.services.askWhatsapp}`;
  const waAttrs = waUrl
    ? `href="${waUrl}" target="_blank" rel="noopener noreferrer" class="service-cta" aria-label="${waAria}"`
    : `href="#booking-form" class="service-cta is-wa-disabled" aria-disabled="true" aria-label="${waAria}" title="${t.booking.whatsappUnconfigured}"`;

  return `
    <article class="service-card reveal-ready is-visible" data-service-id="${service.id}" role="button" tabindex="0" aria-label="${title} — ${t.services.detailsBtn}">
      <div class="service-icon-box">${SERVICE_ICONS[service.icon] || SERVICE_ICONS.car}</div>
      <h3 class="service-title">${title}</h3>
      <p class="service-desc">${desc}</p>
      <div class="service-actions-row">
        <a ${waAttrs}>
          ${ICONS.whatsapp}
          <span class="service-cta-label">${t.services.askWhatsapp}</span>
        </a>
      </div>
    </article>
  `;
}

function renderServices() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const grid = document.getElementById('services-grid');
  const extraWrap = document.getElementById('services-extra-wrap');
  const extraGrid = document.getElementById('services-extra-grid');
  const toggleBtn = document.getElementById('services-extra-toggle');
  const toggleLabel = document.getElementById('services-extra-toggle-label');
  const activeServices = getActiveServices();
  const section = document.getElementById('services');
  if (section) {
    section.hidden = activeServices.length === 0;
  }

  const primaryServices = activeServices.slice(0, 4);
  const extraServices = activeServices.slice(4);

  grid.innerHTML = primaryServices.map((service) => renderServiceCard(service, lang, t)).join('');

  if (extraWrap && extraGrid) {
    if (extraServices.length === 0) {
      extraWrap.hidden = true;
      extraGrid.innerHTML = '';
    } else {
      extraWrap.hidden = false;
      extraGrid.innerHTML = extraServices.map((service) => renderServiceCard(service, lang, t)).join('');
      extraGrid.hidden = !state.showExtraServices;
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(state.showExtraServices));
      }
      if (toggleLabel) {
        toggleLabel.textContent = state.showExtraServices ? t.services.showLess : t.services.showMore;
      }
    }
  }
}

function renderSteps() {
  const t = TRANSLATIONS[state.lang];
  const desktopContainer = document.getElementById('steps-cards-desktop');

  desktopContainer.innerHTML = t.steps.items
    .map((step, idx) => {
      const offsetClass = idx % 2 === 0 ? 'step-offset-low' : '';
      return `
        <div class="step-node ${offsetClass}">
          <span class="step-badge-num"><span>${step.num}</span></span>
          <div class="step-icon-circle">${STEP_ICONS[step.icon] || STEP_ICONS.car}</div>
          <h3 class="step-title">${step.title}</h3>
          <p class="step-desc">${step.desc}</p>
          <span class="step-pin-stem" aria-hidden="true"></span>
        </div>
      `;
    })
    .join('');
}

function renderCars() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const currency = AGENCY_CONFIG.currency[lang];
  const grid = document.getElementById('cars-grid');
  const stage = document.getElementById('fleet-stage');
  const emptyEl = document.getElementById('cars-empty-state');
  const toggleBtn = document.getElementById('toggle-all-cars-btn');
  const toggleLabel = document.getElementById('toggle-all-cars-label');

  const filtersEl = document.getElementById('cars-filters');
  const filtersToggleBtn = document.getElementById('cars-filters-toggle');
  const shouldShowFilters = state.showAllCars || state.showFleetFilters || state.activeFilter !== 'all';
  if (filtersEl) {
    filtersEl.hidden = !shouldShowFilters;
  }
  if (filtersToggleBtn) {
    filtersToggleBtn.setAttribute('aria-expanded', String(shouldShowFilters));
    filtersToggleBtn.classList.toggle('is-active', shouldShowFilters);
  }

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-filter') === state.activeFilter);
  });

  const filtered = getFilteredCars();

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyEl.hidden = false;
    stage.hidden = true;
    toggleBtn.hidden = true;
    return;
  }

  emptyEl.hidden = true;
  stage.hidden = false;

  const isNarrowMobile = window.innerWidth < 360;
  const perPage = isNarrowMobile ? 1 : getCarsPerPage();
  const showAll = state.showAllCars || filtered.length <= perPage;
  stage.classList.toggle('is-expanded', state.showAllCars || filtered.length <= perPage);

  if (filtered.length <= perPage) {
    toggleBtn.hidden = true;
  } else {
    toggleBtn.hidden = false;
    toggleLabel.textContent = state.showAllCars ? t.cars.showSlider : t.cars.showAll;
  }

  let visibleCars = filtered;
  /* Sur très petit mobile < 360px en mode carrousel, piste horizontale scroll-snap */
  if (!showAll && !isNarrowMobile) {
    const start = ((state.carOffset % filtered.length) + filtered.length) % filtered.length;
    visibleCars = [];
    for (let i = 0; i < perPage; i++) {
      visibleCars.push(filtered[(start + i) % filtered.length]);
    }
  }

  const days = state.rentalDays > 0 ? state.rentalDays : 1;

  grid.innerHTML = visibleCars
    .map((car) => {
      const catLabel = t.cars.categories[car.category] || car.category;
      const catLine = car.year ? `${catLabel} · ${car.year}` : catLabel;
      const transLabel = t.cars.transmissions[car.transmission];
      const fuelLabel = t.cars.fuels[car.fuel];
      const breakdown = calculatePricingBreakdown(car, days, []);

      const waUrl = buildBookingWhatsAppUrl({
        lang,
        car,
        pickupLocation: state.booking.pickupLocation,
        returnLocation: state.booking.returnLocation,
        pickupDate: state.booking.pickupDate,
        returnDate: state.booking.returnDate,
        pickupTime: state.booking.pickupTime,
        returnTime: state.booking.returnTime,
        days
      });

      const waAttrs = waUrl
        ? `href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-car-book"`
        : `href="#booking-form" class="btn btn-car-book is-wa-disabled" aria-disabled="true" title="${t.booking.whatsappUnconfigured}"`;

      const estimateHtml = state.hasActiveSearch
        ? `<div class="car-estimate-note">${formatWithUnit(t.cars.estimatedFor, days, t)} ${breakdown.totalPrice} ${currency}</div>`
        : '';

      return `
        <article class="car-card" data-car-id="${car.id}" role="button" tabindex="0" aria-label="${car.name} — ${car.pricePerDay} ${t.cars.perDay}">
          <div class="car-media">
            <img src="${car.image}" alt="${car.name}" width="800" height="520" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
          </div>
          <h3 class="car-title">${car.name}</h3>
          <p class="car-cat-line">${catLine}</p>
          <div class="car-specs-row">
            <span class="car-spec-item">${ICONS.seats}<span>${car.seats} ${t.cars.seatsLabel}</span></span>
            <span aria-hidden="true">·</span>
            <span class="car-spec-item">${ICONS.gear}<span>${transLabel}</span></span>
            <span class="car-spec-sep-fuel" aria-hidden="true">·</span>
            <span class="car-spec-item car-spec-fuel">${ICONS.fuel}<span>${fuelLabel}</span></span>
          </div>
          <div class="car-price-block">
            <span class="car-price-from">${t.cars.from}</span>
            <span class="car-price-main">${car.pricePerDay}</span>
            <span class="car-price-unit">${t.cars.perDay}</span>
            ${estimateHtml}
          </div>
          <div class="car-actions">
            <a ${waAttrs}>
              ${t.cars.bookNow}
            </a>
            <button type="button" class="btn btn-car-details" data-car-details="${car.id}">
              ${t.cars.details}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderWhyUs() {
  const t = TRANSLATIONS[state.lang];
  const grid = document.getElementById('why-grid');
  grid.innerHTML = t.why.items
    .map(
      (item) => `
      <article class="why-card">
        <div class="why-icon-wrap">${WHY_ICONS[item.icon] || WHY_ICONS.shield}</div>
        <h3 class="why-title">${item.title}</h3>
        <p class="why-desc">${item.desc}</p>
      </article>
    `
    )
    .join('');
}

function renderTestimonials() {
  const t = TRANSLATIONS[state.lang];
  const section = document.getElementById('testimonials');
  const demoNoteEl = document.querySelector('.testimonials-demo-note');
  const customItems = Array.isArray(AGENCY_CONFIG.testimonials?.items)
    ? AGENCY_CONFIG.testimonials.items.filter((item) => item && item.name && item.quote)
    : [];
  const hasCustom = customItems.length > 0;

  if (!hasCustom && !AGENCY_CONFIG.isDemoData) {
    if (section) section.hidden = true;
    return;
  }

  const items = hasCustom ? customItems : t.testimonials.items;
  if (!items || items.length === 0) {
    if (section) section.hidden = true;
    return;
  }

  if (section) section.hidden = false;
  if (demoNoteEl) demoNoteEl.hidden = hasCustom;

  const grid = document.getElementById('testimonials-grid');
  const dotsWrap = document.getElementById('testimonials-dots');
  const perPage = Math.min(getReviewsPerPage(), items.length);
  const start = ((state.reviewOffset % items.length) + items.length) % items.length;

  const visible = [];
  for (let i = 0; i < perPage; i++) {
    visible.push(items[(start + i) % items.length]);
  }

  const fiveStars = Array(5).fill(ICONS.star).join('');

  grid.innerHTML = visible
    .map(
      (rev) => `
      <article class="testimonial-card">
        <div class="testimonial-stars" aria-label="${t.a11y.fiveStars}">${fiveStars}</div>
        <p class="testimonial-quote">${rev.quote}</p>
        <div class="testimonial-author">
          <img src="${rev.avatar || '/assets/images/avatar-1.svg'}" alt="${rev.name}" class="testimonial-avatar" width="46" height="46" loading="lazy" decoding="async" />
          <div>
            <span class="testimonial-name">${rev.name}</span>
            <span class="testimonial-meta">${rev.city || ''}</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  dotsWrap.innerHTML = items
    .map(
      (_, idx) => `
      <button
        type="button"
        class="dot-btn ${idx === start ? 'is-active' : ''}"
        data-review-dot="${idx}"
        aria-label="${t.a11y.slideLabel.replace('{index}', String(idx + 1))}"
      ></button>
    `
    )
    .join('');
}

function getFaqAnswer(item, lang) {
  const conditionItems = AGENCY_CONFIG.rentalConditions?.items || [];
  const condMap = {
    documents: 'documents',
    insurance: 'insurance',
    extension: 'extension',
    cancellation: 'cancellation'
  };
  const condId = item.id ? condMap[item.id] : null;
  if (condId) {
    const matched = conditionItems.find((c) => c.id === condId);
    const configuredText = matched?.value?.[lang];
    if (configuredText && configuredText.trim()) {
      return configuredText.trim();
    }
  }
  return item.a;
}

function renderFaq() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const container = document.getElementById('faq-accordion');
  container.innerHTML = t.faq.items
    .map(
      (item, idx) => `
      <div class="faq-item">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="false"
          aria-controls="faq-panel-${idx}"
          id="faq-btn-${idx}"
        >
          <span>${item.q}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div
          id="faq-panel-${idx}"
          class="faq-panel"
          role="region"
          aria-labelledby="faq-btn-${idx}"
          hidden
        >
          ${getFaqAnswer(item, lang)}
        </div>
      </div>
    `
    )
    .join('');
}

function renderLocationSection() {
  const lang = state.lang;
  const section = document.getElementById('location');
  const grid = document.getElementById('location-grid');
  const infoCard = document.getElementById('location-info-card');
  const mapCard = document.getElementById('location-map-card');

  const cityVal = AGENCY_CONFIG.city?.[lang] || '';
  const addressVal = AGENCY_CONFIG.address?.[lang] || '';
  const hoursVal = AGENCY_CONFIG.hours?.[lang] || '';

  const hasCity = isTextConfigured(cityVal);
  const hasAddress = isTextConfigured(addressVal);
  const hasHours = isTextConfigured(hoursVal);
  const hasPhone = isPhoneConfigured();
  const hasWa = isWhatsAppConfigured();

  const cityRow = document.getElementById('location-city-row');
  const addressRow = document.getElementById('location-address-row');
  const hoursRow = document.getElementById('location-hours-row');
  const cityEl = document.getElementById('location-city-text');
  const addressEl = document.getElementById('location-address-text');
  const hoursEl = document.getElementById('location-hours-text');

  if (cityEl) cityEl.textContent = hasCity ? cityVal : '';
  if (addressEl) addressEl.textContent = hasAddress ? addressVal : '';
  if (hoursEl) hoursEl.textContent = hasHours ? hoursVal : '';
  if (cityRow) cityRow.hidden = !hasCity;
  if (addressRow) addressRow.hidden = !hasAddress;
  if (hoursRow) hoursRow.hidden = !hasHours;

  const callBtn = document.getElementById('location-call-btn');
  if (callBtn) {
    callBtn.hidden = !hasPhone;
    if (hasPhone) {
      callBtn.href = `tel:${AGENCY_CONFIG.phoneNumber}`;
      callBtn.removeAttribute('aria-disabled');
      callBtn.classList.remove('is-wa-disabled');
    } else {
      callBtn.removeAttribute('href');
    }
  }

  const waBtn = document.getElementById('location-whatsapp-btn');
  if (waBtn) {
    waBtn.hidden = !hasWa;
    applyWhatsAppLink(waBtn, getGeneralWhatsAppUrl());
  }

  const mapsCfg = AGENCY_CONFIG.googleMaps || {};
  const isMapConfigured =
    mapsCfg.configured === true &&
    typeof mapsCfg.embedUrl === 'string' &&
    mapsCfg.embedUrl.trim().startsWith('https://');
  const hasDirections =
    mapsCfg.configured === true &&
    typeof mapsCfg.directionsUrl === 'string' &&
    mapsCfg.directionsUrl.trim().startsWith('https://');

  const dirBtn = document.getElementById('location-directions-btn');
  if (dirBtn) {
    dirBtn.hidden = !hasDirections;
    dirBtn.href = hasDirections ? mapsCfg.directionsUrl.trim() : '#';
  }

  const frameWrap = document.getElementById('location-map-frame-wrap');
  const iframe = document.getElementById('location-map-iframe');
  if (mapCard && frameWrap && iframe) {
    if (isMapConfigured) {
      iframe.src = mapsCfg.embedUrl.trim();
      frameWrap.hidden = false;
      mapCard.hidden = false;
    } else {
      iframe.removeAttribute('src');
      frameWrap.hidden = true;
      mapCard.hidden = true;
    }
  }

  const hasActions = hasDirections || hasPhone || hasWa;
  const actionsWrap = document.getElementById('location-actions');
  if (actionsWrap) actionsWrap.hidden = !hasActions;

  const hasInfo = hasCity || hasAddress || hasHours || hasActions;
  if (infoCard) infoCard.hidden = !hasInfo;
  if (grid) grid.classList.toggle('is-info-only', hasInfo && !isMapConfigured);
  if (section) section.hidden = !hasInfo && !isMapConfigured;
}

function syncFooterAccordions() {
  const isMobile = window.innerWidth <= 767;
  document.querySelectorAll('.footer-acc-trigger').forEach((btn) => {
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    if (isMobile) {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      panel.hidden = !expanded;
    } else {
      panel.hidden = false;
    }
  });
}

function renderFooter() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];

  const servicesList = document.getElementById('footer-services-list');
  servicesList.innerHTML = getActiveServices()
    .map((s) => `<li><a href="#services">${s.title?.[lang] || s.title?.en || s.title?.fr || ''}</a></li>`)
    .join('');

  const contactCol = document.getElementById('footer-contact-col');
  const contactHeading = document.getElementById('footer-contact-heading');
  const contactList = document.getElementById('footer-contact-list');
  const hoursHeading = document.getElementById('footer-hours-heading');
  const hoursTextEl = document.getElementById('footer-hours-text');

  const generalWa = getGeneralWhatsAppUrl();
  const phoneConfigured = isPhoneConfigured();
  const emailConfigured = isEmailConfigured(AGENCY_CONFIG.email);
  const cityText = isTextConfigured(AGENCY_CONFIG.city?.[lang]) ? AGENCY_CONFIG.city[lang].trim() : '';
  const addrText = isTextConfigured(AGENCY_CONFIG.address?.[lang]) ? AGENCY_CONFIG.address[lang].trim() : '';
  const fullLocation = cityText && addrText ? `${cityText} — ${addrText}` : addrText || cityText;

  const contactItems = [];
  if (phoneConfigured) {
    contactItems.push(
      `<li>${ICONS.phone}<a href="tel:${AGENCY_CONFIG.phoneNumber}" dir="ltr">${AGENCY_CONFIG.phoneDisplay}</a></li>`
    );
  }
  if (generalWa && isTextConfigured(AGENCY_CONFIG.whatsappDisplay)) {
    contactItems.push(
      `<li>${ICONS.whatsapp}<a href="${generalWa}" target="_blank" rel="noopener noreferrer" dir="ltr">${AGENCY_CONFIG.whatsappDisplay}</a></li>`
    );
  }
  if (emailConfigured) {
    contactItems.push(`<li>${ICONS.mail}<a href="mailto:${AGENCY_CONFIG.email}">${AGENCY_CONFIG.email}</a></li>`);
  }
  if (fullLocation) {
    contactItems.push(`<li>${ICONS.delivery}<span>${fullLocation}</span></li>`);
  }

  contactList.innerHTML = contactItems.join('');
  contactList.hidden = contactItems.length === 0;
  if (contactHeading) contactHeading.hidden = contactItems.length === 0;

  const rawHours = AGENCY_CONFIG.hours?.[lang] || '';
  const hoursConfigured = isTextConfigured(rawHours);
  if (hoursTextEl) {
    hoursTextEl.textContent = hoursConfigured ? rawHours.trim() : '';
    hoursTextEl.hidden = !hoursConfigured;
  }
  if (hoursHeading) {
    hoursHeading.hidden = !hoursConfigured;
  }
  if (contactCol) {
    contactCol.hidden = contactItems.length === 0 && !hoursConfigured;
  }
  const footerGrid = document.querySelector('.footer-grid');
  if (footerGrid && contactCol) {
    footerGrid.classList.toggle('is-three-cols', contactCol.hidden);
  }

  const socialsWrap = document.getElementById('footer-socials');
  const socialLinks = [];
  if (AGENCY_CONFIG.socials?.whatsapp !== false && generalWa) {
    socialLinks.push(
      `<a class="social-link" href="${generalWa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${ICONS.whatsapp}</a>`
    );
  }
  if (AGENCY_CONFIG.socials?.facebook && AGENCY_CONFIG.socials.facebook.startsWith('http')) {
    socialLinks.push(
      `<a class="social-link" href="${AGENCY_CONFIG.socials.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">${ICONS.facebook}</a>`
    );
  }
  if (AGENCY_CONFIG.socials?.instagram && AGENCY_CONFIG.socials.instagram.startsWith('http')) {
    socialLinks.push(
      `<a class="social-link" href="${AGENCY_CONFIG.socials.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${ICONS.instagram}</a>`
    );
  }
  if (AGENCY_CONFIG.socials?.tiktok && AGENCY_CONFIG.socials.tiktok.startsWith('http')) {
    socialLinks.push(
      `<a class="social-link" href="${AGENCY_CONFIG.socials.tiktok}" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${ICONS.tiktok}</a>`
    );
  }
  socialsWrap.innerHTML = socialLinks.join('');
  socialsWrap.hidden = socialLinks.length === 0;

  syncFooterAccordions();

  const year = new Date().getFullYear();
  document.getElementById('footer-copyright').textContent = t.footer.copyright
    .replace('{year}', String(year))
    .replace('{brand}', AGENCY_CONFIG.brandName);
}

function updateCarModalContent() {
  if (!state.activeModalCarId) return;
  const car = FLEET_CARS.find((c) => c.id === state.activeModalCarId);
  if (!car) return;

  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const currency = AGENCY_CONFIG.currency[lang];

  const modalImg = document.getElementById('modal-car-img');
  modalImg.src = car.image;
  modalImg.alt = car.name;
  modalImg.width = 800;
  modalImg.height = 520;
  document.getElementById('modal-car-title').textContent = car.name;
  document.getElementById('modal-car-category').textContent = car.year
    ? `${t.cars.categories[car.category]} · ${car.year}`
    : t.cars.categories[car.category];

  const descEl = document.getElementById('modal-car-desc');
  if (descEl) {
    const descText = car.description?.[lang] || car.description?.en || '';
    descEl.textContent = descText;
    descEl.hidden = !descText;
  }

  const depositText =
    typeof car.deposit === 'number' && car.deposit > 0
      ? `${t.cars.depositLabel}: ${car.deposit} ${currency}`
      : `${t.cars.depositLabel}: ${t.cars.depositConfirm}`;

  const specBoxes = [
    `<div class="modal-spec-box">${ICONS.seats}<span>${car.seats} ${t.cars.seatsLabel}</span></div>`,
    car.doors
      ? `<div class="modal-spec-box">${ICONS.doors}<span>${car.doors} ${t.cars.doorsLabel}</span></div>`
      : '',
    `<div class="modal-spec-box">${ICONS.gear}<span>${t.cars.transmissions[car.transmission]}</span></div>`,
    `<div class="modal-spec-box">${ICONS.fuel}<span>${t.cars.fuels[car.fuel]}</span></div>`,
    car.ac !== false ? `<div class="modal-spec-box">${ICONS.ac}<span>${t.cars.acLabel}</span></div>` : '',
    `<div class="modal-spec-box">${ICONS.shield}<span>${depositText}</span></div>`
  ].filter(Boolean);

  document.getElementById('modal-car-specs').innerHTML = specBoxes.join('');

  document.getElementById('modal-car-features').innerHTML = (car.features?.[lang] || car.features?.en || [])
    .map((feat) => `<li>${ICONS.check}<span>${feat}</span></li>`)
    .join('');

  const extrasWrap = document.getElementById('modal-extras-wrap');
  const extrasList = document.getElementById('modal-extras-list');
  const enabledExtras = (AGENCY_CONFIG.pricing?.extras || []).filter(
    (ex) => ex.enabled && Number(ex.pricePerDay) > 0
  );
  if (extrasWrap && extrasList) {
    if (enabledExtras.length > 0) {
      extrasWrap.hidden = false;
      extrasList.innerHTML = enabledExtras
        .map((ex) => {
          const checked = state.selectedExtraIds.includes(ex.id) ? 'checked' : '';
          return `
            <label class="modal-extra-chip">
              <input type="checkbox" value="${ex.id}" data-modal-extra ${checked} />
              <span>${ex.label?.[lang] || ex.label?.en || ex.label?.fr || ex.id} (+${ex.pricePerDay} ${currency}/${t.units.day})</span>
            </label>
          `;
        })
        .join('');
    } else {
      extrasWrap.hidden = true;
      extrasList.innerHTML = '';
    }
  }

  const modalPickup = document.getElementById('modal-pickup-location');
  const modalReturn = document.getElementById('modal-return-location');
  const modalStart = document.getElementById('modal-start-date');
  const modalEnd = document.getElementById('modal-end-date');
  const modalPickupTime = document.getElementById('modal-pickup-time');
  const modalReturnTime = document.getElementById('modal-return-time');

  const todayStr = toISODate(new Date());
  modalStart.min = todayStr;
  if (modalStart.value) {
    modalEnd.min = modalStart.value;
  }

  const startTimeVal = modalPickupTime ? modalPickupTime.value : state.booking.pickupTime;
  const endTimeVal = modalReturnTime ? modalReturnTime.value : state.booking.returnTime;
  const returnLocVal = modalReturn ? modalReturn.value : state.booking.returnLocation;

  const days = calculateRentalDays(modalStart.value, modalEnd.value, startTimeVal, endTimeVal);

  const errorEl = document.getElementById('modal-calc-error');
  const waWarnEl = document.getElementById('modal-wa-warning');
  const durationLabel = document.getElementById('modal-duration-label');
  const breakdownEl = document.getElementById('modal-pricing-breakdown');
  const totalEl = document.getElementById('modal-total-price');
  const dailyEl = document.getElementById('modal-daily-price');
  const waBtn = document.getElementById('modal-whatsapp-submit');

  const waConfigured = isWhatsAppConfigured();
  if (waWarnEl) {
    waWarnEl.textContent = t.booking.whatsappUnconfigured;
    waWarnEl.hidden = waConfigured;
  }

  if (isPastDate(modalStart.value, todayStr)) {
    errorEl.textContent = t.booking.errorPastDate;
    errorEl.hidden = false;
    durationLabel.textContent = `${t.modal.durationPrefix} -`;
    if (breakdownEl) breakdownEl.textContent = '';
    totalEl.textContent = '-';
    dailyEl.textContent = `${car.pricePerDay} ${t.cars.perDay}`;
    applyWhatsAppLink(waBtn, null);
    return;
  }

  if (!days || days < 1) {
    errorEl.textContent = t.modal.invalidDates;
    errorEl.hidden = false;
    durationLabel.textContent = `${t.modal.durationPrefix} -`;
    if (breakdownEl) breakdownEl.textContent = '';
    totalEl.textContent = '-';
    dailyEl.textContent = `${car.pricePerDay} ${t.cars.perDay}`;
    applyWhatsAppLink(waBtn, null);
    return;
  }

  errorEl.hidden = true;
  const dayUnit = days === 1 ? t.units.day : t.units.days;
  const breakdown = calculatePricingBreakdown(car, days, state.selectedExtraIds);

  durationLabel.textContent = `${t.modal.durationPrefix} ${days} ${dayUnit}`;

  if (breakdownEl) {
    const parts = [];
    if (breakdown.deliveryFee > 0 || breakdown.extrasTotal > 0 || breakdown.appliedRateType !== 'daily') {
      parts.push(`${t.modal.basePriceLabel} ${breakdown.basePrice} ${currency}`);
    }
    if (breakdown.deliveryFee > 0) {
      parts.push(`${t.modal.deliveryFeeLabel} ${breakdown.deliveryFee} ${currency}`);
    }
    if (breakdown.extrasTotal > 0) {
      parts.push(`${t.modal.extrasTitle} ${breakdown.extrasTotal} ${currency}`);
    }
    breakdownEl.textContent = parts.join(' · ');
  }

  totalEl.textContent = `${t.modal.totalLabel} ${breakdown.totalPrice} ${currency}`;
  dailyEl.textContent = `${car.pricePerDay} ${t.cars.perDay}`;

  const waUrl = buildBookingWhatsAppUrl({
    lang,
    car,
    pickupLocation: modalPickup.value,
    returnLocation: returnLocVal,
    pickupDate: modalStart.value,
    returnDate: modalEnd.value,
    pickupTime: startTimeVal,
    returnTime: endTimeVal,
    days,
    selectedExtraIds: state.selectedExtraIds
  });

  applyWhatsAppLink(waBtn, waUrl);
}

function updateServiceModalContent() {
  if (!state.activeServiceId) return;
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const service = AGENCY_SERVICES.find((s) => s.id === state.activeServiceId);
  if (!service) return;

  const title = service.title?.[lang] || service.title?.en || service.title?.fr || '';
  const desc = service.details?.[lang] || service.description?.[lang] || service.details?.en || service.description?.en || '';
  const highlights = service.highlights?.[lang] || service.highlights?.en || [];

  document.getElementById('service-modal-icon').innerHTML = SERVICE_ICONS[service.icon] || SERVICE_ICONS.car;
  document.getElementById('service-modal-title').textContent = title;
  document.getElementById('service-modal-desc').textContent = desc;

  const modalImg = document.getElementById('service-modal-img');
  if (modalImg) {
    if (service.image) {
      modalImg.src = service.image;
      modalImg.alt = title;
      modalImg.hidden = false;
    } else {
      modalImg.removeAttribute('src');
      modalImg.hidden = true;
    }
  }

  document.getElementById('service-modal-highlights').innerHTML = highlights
    .map((item) => `<li>${ICONS.check}<span>${item}</span></li>`)
    .join('');

  const cityEl = document.getElementById('service-modal-city');
  const notesEl = document.getElementById('service-modal-notes');
  const waBtn = document.getElementById('service-modal-wa-btn');
  const waWarnEl = document.getElementById('service-modal-wa-warning');

  if (notesEl) {
    notesEl.placeholder = t.services.notesPlaceholder;
  }

  if (waWarnEl) {
    waWarnEl.textContent = t.booking.whatsappUnconfigured;
    waWarnEl.hidden = isWhatsAppConfigured();
  }

  const waUrl = buildServiceWhatsAppUrl(service, lang, {
    city: cityEl ? cityEl.value : '',
    notes: notesEl ? notesEl.value : ''
  });
  applyWhatsAppLink(waBtn, waUrl);
}

function openServiceModal(serviceId) {
  state.activeServiceId = serviceId;
  const modal = document.getElementById('service-modal');
  const cityEl = document.getElementById('service-modal-city');
  const notesEl = document.getElementById('service-modal-notes');
  if (cityEl) cityEl.value = state.booking.pickupLocation;
  if (notesEl) notesEl.value = '';
  updateServiceModalContent();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('service-modal-close').focus();
}

function openCarModal(carId) {
  state.activeModalCarId = carId;
  state.selectedExtraIds = [];
  const modal = document.getElementById('car-modal');
  document.getElementById('modal-pickup-location').value = state.booking.pickupLocation;
  const modalReturn = document.getElementById('modal-return-location');
  if (modalReturn) modalReturn.value = state.booking.returnLocation;
  document.getElementById('modal-start-date').value = state.booking.pickupDate;
  document.getElementById('modal-end-date').value = state.booking.returnDate;
  const modalPickupTime = document.getElementById('modal-pickup-time');
  const modalReturnTime = document.getElementById('modal-return-time');
  if (modalPickupTime) modalPickupTime.value = state.booking.pickupTime;
  if (modalReturnTime) modalReturnTime.value = state.booking.returnTime;
  updateCarModalContent();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('car-modal-close').focus();
}

function openConditionsModal() {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const modal = document.getElementById('conditions-modal');
  const noteEl = document.getElementById('conditions-template-note');
  const listEl = document.getElementById('conditions-modal-list');

  if (noteEl) {
    noteEl.textContent = t.conditions.templateNote;
    noteEl.hidden = !AGENCY_CONFIG.rentalConditions?.isTemplate;
  }

  const items = AGENCY_CONFIG.rentalConditions?.items || [];
  if (listEl) {
    listEl.innerHTML = items
      .map(
        (item) => `
        <div class="conditions-row">
          <dt>${item.label?.[lang] || item.label?.en || item.label?.fr || ''}</dt>
          <dd>${item.value?.[lang] || item.value?.en || item.value?.fr || ''}</dd>
        </div>
      `
      )
      .join('');
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('conditions-modal-close').focus();
}

function openLegalModal(type) {
  const lang = state.lang;
  const t = TRANSLATIONS[lang];
  const modal = document.getElementById('legal-modal');
  const titleEl = document.getElementById('legal-modal-title');
  const contentEl = document.getElementById('legal-modal-content');
  const legalCfg = AGENCY_CONFIG.legal || {};

  if (type === 'terms') {
    titleEl.textContent = t.legal.termsTitle;
    const body = legalCfg.terms?.[lang] || t.legal.termsBody;
    const company = legalCfg.companyName?.[lang] || AGENCY_CONFIG.brandName;
    const reg = legalCfg.registration || {};
    const resolveRegVal = (entry) => (typeof entry === 'string' ? entry : entry?.[lang] || entry?.en || '-');
    const regLine = `${company} — RC: ${resolveRegVal(reg.rc)} · ICE: ${resolveRegVal(reg.ice)} · IF: ${resolveRegVal(reg.ifCode)}`;
    contentEl.innerHTML = [...body, regLine].map((p) => `<p>${p}</p>`).join('');
  } else {
    titleEl.textContent = t.legal.privacyTitle;
    const body = legalCfg.privacy?.[lang] || t.legal.privacyBody;
    contentEl.innerHTML = body.map((p) => `<p>${p}</p>`).join('');
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('legal-modal-close').focus();
}

function closeAllModals() {
  document.getElementById('car-modal').hidden = true;
  document.getElementById('service-modal').hidden = true;
  document.getElementById('conditions-modal').hidden = true;
  document.getElementById('legal-modal').hidden = true;
  state.activeModalCarId = null;
  state.activeServiceId = null;
  document.body.style.overflow = '';
}

function updateSearchSummaryBanner() {
  const t = TRANSLATIONS[state.lang];
  const bar = document.getElementById('search-summary-bar');
  const textEl = document.getElementById('search-summary-text');

  if (!state.hasActiveSearch) {
    bar.hidden = true;
    return;
  }

  const pickupLabel = getLocationLabel(state.booking.pickupLocation, state.lang);
  const returnLabel = getLocationLabel(state.booking.returnLocation, state.lang);
  const routeText = pickupLabel === returnLabel ? pickupLabel : `${pickupLabel} → ${returnLabel}`;
  textEl.textContent = `${routeText} · ${state.booking.pickupDate} (${state.booking.pickupTime}) → ${state.booking.returnDate} (${state.booking.returnTime}) — ${formatWithUnit(t.booking.searchSuccess, state.rentalDays, t)}`;
  bar.hidden = false;
}

function renderAll() {
  applyStaticTranslations();
  populateSelects();
  renderServices();
  renderSteps();
  renderCars();
  renderWhyUs();
  renderTestimonials();
  renderFaq();
  renderLocationSection();
  renderFooter();
  updateSearchSummaryBanner();
  if (state.activeModalCarId) {
    updateCarModalContent();
  }
  if (state.activeServiceId) {
    updateServiceModalContent();
  }
  if (typeof window.__syncRoadCar === 'function') {
    window.__syncRoadCar();
  }
}

function setupAnimatedRoad() {
  const section = document.getElementById('steps');
  const roadWrap = document.querySelector('.road-svg-wrap');
  const path = document.getElementById('road-motion-path');
  const carEl = document.getElementById('road-animated-car');
  const carImg = carEl ? carEl.querySelector('img') : null;
  if (!section || !roadWrap || !path || !carEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const totalLen = path.getTotalLength();
  const LOOP_DURATION_MS = 9500;
  const START_T = 0.04;
  const END_T = 0.96;

  let wrapWidth = roadWrap.clientWidth || 0;
  let wrapHeight = roadWrap.clientHeight || 0;
  let carWidth = carEl.offsetWidth || 112;
  let carHeight = carEl.offsetHeight || 42;
  let currentProgress = 0.36;
  let lastTimestamp = null;
  let rafId = null;
  let isInView = true;

  function measure() {
    wrapWidth = roadWrap.clientWidth || 0;
    wrapHeight = roadWrap.clientHeight || 0;
    carWidth = carEl.offsetWidth || 112;
    carHeight = carEl.offsetHeight || 42;
  }

  function positionCar(progress) {
    if (wrapWidth <= 0 || wrapHeight <= 0) return;

    const isRtl = document.documentElement.dir === 'rtl';
    const clamped = Math.max(START_T, Math.min(END_T, progress));
    const pathRatio = isRtl ? 1 - clamped : clamped;
    const dist = pathRatio * totalLen;

    const pt = path.getPointAtLength(dist);
    const ptBehind = path.getPointAtLength(Math.max(0, dist - 5));
    const ptAhead = path.getPointAtLength(Math.min(totalLen, dist + 5));

    const scaleX = wrapWidth / 1200;
    const scaleY = wrapHeight / 230;
    const dxPx = (ptAhead.x - ptBehind.x) * scaleX;
    const dyPx = (ptAhead.y - ptBehind.y) * scaleY;
    const angle = (Math.atan2(dyPx, dxPx) * 180) / Math.PI;

    const xPx = pt.x * scaleX - carWidth / 2;
    const yPx = pt.y * scaleY - carHeight * 0.72;

    let opacity = 1;
    if (!prefersReduced) {
      const fadeSpan = 0.07;
      if (clamped < START_T + fadeSpan) {
        opacity = (clamped - START_T) / fadeSpan;
      } else if (clamped > END_T - fadeSpan) {
        opacity = (END_T - clamped) / fadeSpan;
      }
      opacity = Math.max(0, Math.min(1, opacity));
    }

    carEl.style.opacity = opacity.toFixed(2);
    carEl.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0) rotate(${angle.toFixed(2)}deg)`;

    /* La découpe road_car_yellow regarde vers la gauche par défaut */
    if (carImg) {
      carImg.style.transform = isRtl ? 'scaleX(1)' : 'scaleX(-1)';
    }
  }

  function tick(timestamp) {
    if (!isInView || document.hidden || prefersReduced) {
      rafId = null;
      lastTimestamp = null;
      return;
    }

    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }
    const delta = Math.min(100, timestamp - lastTimestamp);
    lastTimestamp = timestamp;

    const span = END_T - START_T;
    currentProgress += (delta / LOOP_DURATION_MS) * span;
    if (currentProgress > END_T) {
      currentProgress = START_T + ((currentProgress - END_T) % span);
    }

    positionCar(currentProgress);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (prefersReduced) {
      measure();
      positionCar(0.5);
      return;
    }
    if (rafId === null && isInView && !document.hidden) {
      lastTimestamp = null;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function syncRoadCar() {
    measure();
    positionCar(prefersReduced ? 0.5 : currentProgress);
    startLoop();
  }

  if (typeof window.IntersectionObserver === 'function') {
    const observer = new window.IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry && entry.isIntersecting);
        if (isInView) {
          startLoop();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          lastTimestamp = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
  }

  if (typeof window.ResizeObserver === 'function') {
    const resizeObs = new window.ResizeObserver(() => {
      measure();
      positionCar(prefersReduced ? 0.5 : currentProgress);
    });
    resizeObs.observe(roadWrap);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        lastTimestamp = null;
      }
    } else {
      startLoop();
    }
  });

  window.__syncRoadCar = syncRoadCar;
  window.addEventListener('resize', syncRoadCar);
  syncRoadCar();
}

function setupScrollSpy() {
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = ['hero', 'cars', 'services', 'why-us', 'faq']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const siteHeader = document.getElementById('site-header');
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 140;
    let currentId = 'hero';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-nav') === currentId);
    });

    const backTopBtn = document.getElementById('back-to-top');
    if (backTopBtn) {
      backTopBtn.hidden = window.scrollY < 420;
    }
    syncFloatingWhatsAppVisibility();
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

function validateAndApplyBooking(shouldScroll = false) {
  const t = TRANSLATIONS[state.lang];
  const feedback = document.getElementById('booking-feedback');

  const pickupLoc = document.getElementById('pickup-location').value;
  const returnLoc = document.getElementById('return-location').value;
  const pDate = document.getElementById('pickup-date').value;
  const rDate = document.getElementById('return-date').value;
  const pTime = document.getElementById('pickup-time').value;
  const rTime = document.getElementById('return-time').value;
  const vType = document.getElementById('vehicle-type').value;

  if (!pickupLoc || !returnLoc || !pDate || !rDate || !pTime || !rTime) {
    feedback.textContent = t.booking.errorMissingFields;
    feedback.className = 'booking-feedback is-error';
    feedback.hidden = false;
    return false;
  }

  const todayStr = toISODate(new Date());
  if (isPastDate(pDate, todayStr)) {
    feedback.textContent = t.booking.errorPastDate;
    feedback.className = 'booking-feedback is-error';
    feedback.hidden = false;
    return false;
  }

  const days = calculateRentalDays(pDate, rDate, pTime, rTime);
  if (!days || days < 1) {
    feedback.textContent = t.booking.errorInvalidDates;
    feedback.className = 'booking-feedback is-error';
    feedback.hidden = false;
    return false;
  }

  state.booking = {
    pickupLocation: pickupLoc,
    returnLocation: returnLoc,
    pickupDate: pDate,
    returnDate: rDate,
    pickupTime: pTime,
    returnTime: rTime,
    vehicleType: vType
  };
  state.rentalDays = days;
  state.hasActiveSearch = true;
  state.activeFilter = vType || 'all';
  state.carOffset = 0;

  feedback.textContent = formatWithUnit(t.booking.searchSuccess, days, t);
  feedback.className = 'booking-feedback is-success';
  feedback.hidden = false;

  applyStaticTranslations();
  updateSearchSummaryBanner();
  renderLocationSection();
  renderCars();
  if (shouldScroll) {
    document.getElementById('cars').scrollIntoView({ behavior: 'smooth' });
  }
  return true;
}

function handleServiceContainerEvents(container) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    if (e.target.closest('.service-cta')) {
      return;
    }
    const card = e.target.closest('[data-service-id]');
    if (card) {
      openServiceModal(card.getAttribute('data-service-id'));
    }
  });

  container.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.service-cta')) {
      const card = e.target.closest('[data-service-id]');
      if (card) {
        e.preventDefault();
        openServiceModal(card.getAttribute('data-service-id'));
      }
    }
  });
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const disabledEl = e.target.closest('.is-wa-disabled[aria-disabled="true"]');
    if (disabledEl) {
      e.preventDefault();
      state.showWhatsAppWarning = true;
      const warnEl = document.getElementById('booking-wa-warning');
      if (warnEl) {
        warnEl.textContent = TRANSLATIONS[state.lang].booking.whatsappUnconfigured;
        warnEl.hidden = false;
      }
    }
    if (e.target.closest('[data-open-conditions]')) {
      e.preventDefault();
      openConditionsModal();
    }
  });

  document.querySelectorAll('#lang-switch [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (!isValidLanguage(targetLang) || targetLang === state.lang) return;
      state.lang = targetLang;
      saveLanguage(state.lang);
      renderAll();
      const feedback = document.getElementById('booking-feedback');
      if (state.hasActiveSearch && !feedback.hidden) {
        feedback.textContent = formatWithUnit(
          TRANSLATIONS[state.lang].booking.searchSuccess,
          state.rentalDays,
          TRANSLATIONS[state.lang]
        );
      }
    });
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileBtn.addEventListener('click', () => {
    const t = TRANSLATIONS[state.lang];
    const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !expanded;
    mobileBtn.setAttribute('aria-expanded', String(nextExpanded));
    mobileBtn.setAttribute('aria-label', nextExpanded ? t.a11y.closeMenu : t.a11y.openMenu);
    mobileDrawer.hidden = expanded;
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      const t = TRANSLATIONS[state.lang];
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.setAttribute('aria-label', t.a11y.openMenu);
    });
  });

  const extraBookingBtn = document.getElementById('booking-extra-toggle');
  if (extraBookingBtn) {
    extraBookingBtn.addEventListener('click', () => {
      state.showExtraBooking = !state.showExtraBooking;
      syncBookingExtrasToggleUI();
    });
  }

  const extraServicesBtn = document.getElementById('services-extra-toggle');
  if (extraServicesBtn) {
    extraServicesBtn.addEventListener('click', () => {
      state.showExtraServices = !state.showExtraServices;
      renderServices();
    });
  }

  const pickupLocSel = document.getElementById('pickup-location');
  const returnLocSel = document.getElementById('return-location');
  pickupLocSel.addEventListener('change', () => {
    state.locationCustomized = true;
    if (!state.customReturnLocation && returnLocSel) {
      returnLocSel.value = pickupLocSel.value;
      state.booking.returnLocation = pickupLocSel.value;
    }
    state.booking.pickupLocation = pickupLocSel.value;
    syncBookingPillDisplays();
    if (state.hasActiveSearch) {
      validateAndApplyBooking(false);
    }
  });

  returnLocSel.addEventListener('change', () => {
    state.customReturnLocation = returnLocSel.value !== pickupLocSel.value;
    state.booking.returnLocation = returnLocSel.value;
    if (state.hasActiveSearch) {
      validateAndApplyBooking(false);
    }
  });

  const pickupDateInput = document.getElementById('pickup-date');
  const returnDateInput = document.getElementById('return-date');

  [pickupDateInput, returnDateInput].forEach((input) => {
    input.addEventListener('click', () => {
      try {
        if (typeof input.showPicker === 'function') {
          input.showPicker();
        }
      } catch (_) {
        // Ignore if browser restricts showPicker or picker is already open
      }
    });
  });

  pickupDateInput.addEventListener('change', () => {
    state.pickupDateCustomized = true;
    state.booking.pickupDate = pickupDateInput.value;
    if (pickupDateInput.value) {
      returnDateInput.min = pickupDateInput.value;
    }
    syncBookingPillDisplays();
    if (state.hasActiveSearch) {
      validateAndApplyBooking(false);
    }
  });

  returnDateInput.addEventListener('change', () => {
    state.returnDateCustomized = true;
    state.booking.returnDate = returnDateInput.value;
    syncBookingPillDisplays();
    if (state.hasActiveSearch) {
      validateAndApplyBooking(false);
    }
  });

  ['pickup-time', 'return-time', 'vehicle-type'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      if (state.hasActiveSearch) {
        validateAndApplyBooking(false);
      }
    });
  });

  document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    validateAndApplyBooking(true);
  });

  document.getElementById('reset-search-btn').addEventListener('click', () => {
    state.hasActiveSearch = false;
    state.locationCustomized = false;
    state.pickupDateCustomized = false;
    state.returnDateCustomized = false;
    state.activeFilter = 'all';
    state.carOffset = 0;
    document.getElementById('booking-feedback').hidden = true;
    document.getElementById('vehicle-type').value = 'all';
    syncBookingPillDisplays();
    updateSearchSummaryBanner();
    renderCars();
  });

  document.getElementById('empty-reset-btn').addEventListener('click', () => {
    state.activeFilter = 'all';
    state.carOffset = 0;
    renderCars();
  });

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.getAttribute('data-filter') || 'all';
      state.carOffset = 0;
      renderCars();
    });
  });

  document.getElementById('cars-prev-btn').addEventListener('click', () => {
    const grid = document.getElementById('cars-grid');
    if (window.innerWidth < 360 && !state.showAllCars && grid) {
      const dirSign = document.documentElement.dir === 'rtl' ? 1 : -1;
      grid.scrollBy({ left: dirSign * (grid.clientWidth * 0.8), behavior: 'smooth' });
      return;
    }
    state.carOffset -= 1;
    renderCars();
  });

  document.getElementById('cars-next-btn').addEventListener('click', () => {
    const grid = document.getElementById('cars-grid');
    if (window.innerWidth < 360 && !state.showAllCars && grid) {
      const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
      grid.scrollBy({ left: dirSign * (grid.clientWidth * 0.8), behavior: 'smooth' });
      return;
    }
    state.carOffset += 1;
    renderCars();
  });

  document.getElementById('toggle-all-cars-btn').addEventListener('click', () => {
    state.showAllCars = !state.showAllCars;
    renderCars();
  });

  const filtersToggleBtn = document.getElementById('cars-filters-toggle');
  if (filtersToggleBtn) {
    filtersToggleBtn.addEventListener('click', () => {
      state.showFleetFilters = !state.showFleetFilters;
      renderCars();
    });
  }

  handleServiceContainerEvents(document.getElementById('services-grid'));
  handleServiceContainerEvents(document.getElementById('services-extra-grid'));

  ['service-modal-city', 'service-modal-notes'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateServiceModalContent);
      el.addEventListener('change', updateServiceModalContent);
    }
  });

  const carsGridEl = document.getElementById('cars-grid');
  carsGridEl.addEventListener('click', (e) => {
    const detailsBtn = e.target.closest('[data-car-details]');
    if (detailsBtn) {
      openCarModal(detailsBtn.getAttribute('data-car-details'));
      return;
    }
    if (e.target.closest('.btn-car-book')) {
      return;
    }
    const card = e.target.closest('.car-card[data-car-id]');
    if (card) {
      openCarModal(card.getAttribute('data-car-id'));
    }
  });

  carsGridEl.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a, button')) {
      const card = e.target.closest('.car-card[data-car-id]');
      if (card) {
        e.preventDefault();
        openCarModal(card.getAttribute('data-car-id'));
      }
    }
  });

  [
    'modal-pickup-location',
    'modal-return-location',
    'modal-start-date',
    'modal-end-date',
    'modal-pickup-time',
    'modal-return-time'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateCarModalContent);
  });

  const extrasList = document.getElementById('modal-extras-list');
  if (extrasList) {
    extrasList.addEventListener('change', (e) => {
      if (e.target.matches('[data-modal-extra]')) {
        state.selectedExtraIds = Array.from(
          extrasList.querySelectorAll('[data-modal-extra]:checked')
        ).map((input) => input.value);
        updateCarModalContent();
      }
    });
  }

  document.getElementById('reviews-prev-btn').addEventListener('click', () => {
    state.reviewOffset -= 1;
    renderTestimonials();
  });

  document.getElementById('reviews-next-btn').addEventListener('click', () => {
    state.reviewOffset += 1;
    renderTestimonials();
  });

  document.getElementById('testimonials-dots').addEventListener('click', (e) => {
    const dot = e.target.closest('[data-review-dot]');
    if (dot) {
      state.reviewOffset = Number(dot.getAttribute('data-review-dot'));
      renderTestimonials();
    }
  });

  document.getElementById('faq-accordion').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);

    document.querySelectorAll('#faq-accordion .faq-trigger').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      const p = document.getElementById(btn.getAttribute('aria-controls'));
      if (p) p.hidden = true;
    });

    if (!isExpanded && panel) {
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegalModal(btn.getAttribute('data-legal')));
  });

  document.getElementById('car-modal-close').addEventListener('click', closeAllModals);
  document.getElementById('service-modal-close').addEventListener('click', closeAllModals);
  document.getElementById('conditions-modal-close').addEventListener('click', closeAllModals);
  document.getElementById('legal-modal-close').addEventListener('click', closeAllModals);

  ['car-modal', 'service-modal', 'conditions-modal', 'legal-modal'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target.id === id) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.footer-acc-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.innerWidth > 767) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      renderCars();
      renderTestimonials();
      syncFooterAccordions();
      syncFloatingWhatsAppVisibility();
      if (typeof window.__syncRoadCar === 'function') {
        window.__syncRoadCar();
      }
    }, 150);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDates();
  renderAll();
  bindEvents();
  setupAnimatedRoad();
  setupScrollSpy();
});
