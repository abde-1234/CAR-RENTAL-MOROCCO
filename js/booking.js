import { AGENCY_CONFIG } from './config.js';
import { TRANSLATIONS } from './translations.js';

/**
 * Formate une date Date en YYYY-MM-DD
 */
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Vérifie si une date ISO (YYYY-MM-DD) est antérieure à aujourd'hui
 */
export function isPastDate(dateStr, todayStr = toISODate(new Date())) {
  if (!dateStr) return false;
  return dateStr < todayStr;
}

const PLACEHOLDER_PHONE_PATTERN = /^(?:\+?212|0)?[5-7]0{8}$|^(?:0+|12345678+)$/;

/**
 * Vérifie si un numéro WhatsApp valide (8 à 15 chiffres) et non fictif est configuré
 */
export function isWhatsAppConfigured(num = AGENCY_CONFIG.whatsappNumber) {
  if (typeof num !== 'string') return false;
  const cleaned = num.replace(/\s+/g, '');
  if (PLACEHOLDER_PHONE_PATTERN.test(cleaned)) return false;
  return /^[1-9]\d{7,14}$/.test(cleaned);
}

/**
 * Vérifie si un numéro de téléphone réel (non fictif) est configuré
 */
export function isPhoneConfigured(num = AGENCY_CONFIG.phoneNumber) {
  if (typeof num !== 'string') return false;
  const cleaned = num.replace(/[\s()-]/g, '');
  if (PLACEHOLDER_PHONE_PATTERN.test(cleaned)) return false;
  return /^\+?[1-9]\d{7,14}$/.test(cleaned);
}

/**
 * Vérifie si une adresse e-mail réelle (non exemple) est configurée
 */
export function isEmailConfigured(email = AGENCY_CONFIG.email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (!trimmed || /agence-exemple|example\.com/i.test(trimmed)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Vérifie qu'un champ texte commercial est réellement renseigné (non vide et sans mention de maquette/config)
 */
export function isTextConfigured(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/js\/config\.js|نموذج عرض|à compléter|à définir|to be completed|تُحدد من الإعدادات/i.test(trimmed);
}

/**
 * Calcule la durée de location en jours entiers (>= 1) ou -1/null si invalide
 */
export function calculateRentalDays(startDateStr, endDateStr, startTimeStr = '10:00', endTimeStr = '10:00') {
  if (!startDateStr || !endDateStr) {
    return null;
  }
  const start = new Date(`${startDateStr}T${startTimeStr}:00`);
  const end = new Date(`${endDateStr}T${endTimeStr}:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return null;
  }
  const diffMs = end.getTime() - start.getTime();
  if (diffMs <= 0) {
    return -1;
  }
  const hours = diffMs / (1000 * 60 * 60);
  const grace = Number.isFinite(AGENCY_CONFIG.pricing?.graceHours) ? AGENCY_CONFIG.pricing.graceHours : 2;
  const days = Math.max(1, Math.ceil((hours - grace) / 24));
  return days;
}

/**
 * Calcule le détail estimatif : tarif véhicule (journalier, hebdo ou mensuel optionnels),
 * frais de livraison optionnels et suppléments sélectionnés.
 */
export function calculatePricingBreakdown(car, days, selectedExtraIds = []) {
  const validDays = days && days > 0 ? days : 1;
  let basePrice = car.pricePerDay * validDays;
  let appliedRateType = 'daily';

  if (validDays >= 30 && typeof car.monthlyPrice === 'number' && car.monthlyPrice > 0) {
    const months = Math.floor(validDays / 30);
    const remDays = validDays % 30;
    basePrice = months * car.monthlyPrice + remDays * car.pricePerDay;
    appliedRateType = 'monthly';
  } else if (validDays >= 7 && typeof car.weeklyPrice === 'number' && car.weeklyPrice > 0) {
    const weeks = Math.floor(validDays / 7);
    const remDays = validDays % 7;
    basePrice = weeks * car.weeklyPrice + remDays * car.pricePerDay;
    appliedRateType = 'weekly';
  }

  const deliveryCfg = AGENCY_CONFIG.pricing?.deliveryFee;
  const deliveryFee =
    deliveryCfg && deliveryCfg.enabled && Number(deliveryCfg.amountMAD) > 0
      ? Number(deliveryCfg.amountMAD)
      : 0;

  const availableExtras = (AGENCY_CONFIG.pricing?.extras || []).filter(
    (ex) => ex.enabled && Number(ex.pricePerDay) > 0
  );
  const selectedExtras = availableExtras.filter((ex) => selectedExtraIds.includes(ex.id));
  const extrasTotal = selectedExtras.reduce(
    (sum, ex) => sum + Number(ex.pricePerDay) * validDays,
    0
  );

  return {
    days: validDays,
    appliedRateType,
    basePrice,
    deliveryFee,
    selectedExtras,
    extrasTotal,
    totalPrice: basePrice + deliveryFee + extrasTotal
  };
}

/**
 * Retourne le libellé localisé d'un lieu de prise en charge
 */
export function getLocationLabel(locationId, lang) {
  const found = AGENCY_CONFIG.locations.find((loc) => loc.id === locationId);
  if (!found) {
    return locationId || '-';
  }
  return found[lang] || found.en || found.fr;
}

/**
 * Génère le lien WhatsApp structuré pour une demande de réservation (retourne null si WhatsApp non configuré)
 */
export function buildBookingWhatsAppUrl({
  lang,
  car = null,
  pickupLocation,
  returnLocation,
  pickupDate,
  returnDate,
  pickupTime,
  returnTime,
  days,
  selectedExtraIds = []
}) {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const resolvedLang = TRANSLATIONS[lang] ? lang : 'en';
  const t = TRANSLATIONS[resolvedLang];
  const pickupLabel = getLocationLabel(pickupLocation, resolvedLang);
  const returnLabel = getLocationLabel(returnLocation || pickupLocation, resolvedLang);
  const validDays = days && days > 0 ? days : 1;
  const dayUnit = validDays === 1 ? t.units.day : t.units.days;
  const currency = AGENCY_CONFIG.currency[resolvedLang] || 'MAD';
  const breakdown = car ? calculatePricingBreakdown(car, validDays, selectedExtraIds) : null;

  const lines = [];
  if (resolvedLang === 'ar') {
    lines.push('السلام عليكم، أرغب في حجز سيارة.');
    lines.push('');
    if (car) {
      lines.push(`السيارة : ${car.name}`);
    }
    lines.push(`تاريخ الاستلام : ${pickupDate}`);
    lines.push(`ساعة الاستلام : ${pickupTime}`);
    lines.push(`تاريخ الإرجاع : ${returnDate}`);
    lines.push(`ساعة الإرجاع : ${returnTime}`);
    lines.push(`مكان الاستلام : ${pickupLabel}`);
    lines.push(`مكان الإرجاع : ${returnLabel}`);
    lines.push(`المدة : ${validDays} ${dayUnit}`);
    if (breakdown) {
      if (breakdown.deliveryFee > 0) {
        lines.push(`رسوم التوصيل : ${breakdown.deliveryFee} ${currency}`);
      }
      if (breakdown.selectedExtras.length > 0) {
        const extraNames = breakdown.selectedExtras.map((e) => e.label.ar || e.label.en).join('، ');
        lines.push(`إضافات مختارة : ${extraNames} (${breakdown.extrasTotal} ${currency})`);
      }
      lines.push(`السعر التقديري : ${breakdown.totalPrice} ${currency}`);
    }
    lines.push('');
    lines.push('شكراً لتأكيد التوفر.');
  } else if (resolvedLang === 'fr') {
    lines.push('Bonjour, je souhaite réserver un véhicule.');
    lines.push('');
    if (car) {
      lines.push(`Véhicule : ${car.name}`);
    }
    lines.push(`Date de départ : ${pickupDate}`);
    lines.push(`Heure de départ : ${pickupTime}`);
    lines.push(`Date de retour : ${returnDate}`);
    lines.push(`Heure de retour : ${returnTime}`);
    lines.push(`Lieu de récupération : ${pickupLabel}`);
    lines.push(`Lieu de restitution : ${returnLabel}`);
    lines.push(`Durée : ${validDays} ${dayUnit}`);
    if (breakdown) {
      if (breakdown.deliveryFee > 0) {
        lines.push(`Frais de livraison : ${breakdown.deliveryFee} ${currency}`);
      }
      if (breakdown.selectedExtras.length > 0) {
        const extraNames = breakdown.selectedExtras.map((e) => e.label.fr || e.label.en).join(', ');
        lines.push(`Suppléments : ${extraNames} (${breakdown.extrasTotal} ${currency})`);
      }
      lines.push(`Prix estimatif : ${breakdown.totalPrice} ${currency}`);
    }
    lines.push('');
    lines.push('Merci de me confirmer la disponibilité.');
  } else {
    lines.push('Hello, I would like to book a vehicle.');
    lines.push('');
    if (car) {
      lines.push(`Vehicle: ${car.name}`);
    }
    lines.push(`Pick-up Date: ${pickupDate}`);
    lines.push(`Pick-up Time: ${pickupTime}`);
    lines.push(`Return Date: ${returnDate}`);
    lines.push(`Return Time: ${returnTime}`);
    lines.push(`Pick-up Location: ${pickupLabel}`);
    lines.push(`Return Location: ${returnLabel}`);
    lines.push(`Duration: ${validDays} ${dayUnit}`);
    if (breakdown) {
      if (breakdown.deliveryFee > 0) {
        lines.push(`Delivery fee: ${breakdown.deliveryFee} ${currency}`);
      }
      if (breakdown.selectedExtras.length > 0) {
        const extraNames = breakdown.selectedExtras.map((e) => e.label.en || e.label.fr).join(', ');
        lines.push(`Optional extras: ${extraNames} (${breakdown.extrasTotal} ${currency})`);
      }
      lines.push(`Estimated price: ${breakdown.totalPrice} ${currency}`);
    }
    lines.push('');
    lines.push('Please confirm availability.');
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  const cleanedPhone = AGENCY_CONFIG.whatsappNumber.replace(/\s+/g, '');
  return `https://wa.me/${cleanedPhone}?text=${encoded}`;
}

/**
 * Génère le lien WhatsApp pour une demande de service (retourne null si WhatsApp non configuré)
 */
export function buildServiceWhatsAppUrl(serviceOrTitle, lang, options = {}) {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const resolvedLang = TRANSLATIONS[lang] ? lang : 'en';
  const { city = '', notes = '' } = options;
  const serviceTitle =
    typeof serviceOrTitle === 'string'
      ? serviceOrTitle
      : serviceOrTitle?.title?.[resolvedLang] || serviceOrTitle?.title?.en || serviceOrTitle?.title?.fr || '';

  const template =
    typeof serviceOrTitle === 'object' && serviceOrTitle?.whatsappMessage?.[resolvedLang]
      ? serviceOrTitle.whatsappMessage[resolvedLang]
      : resolvedLang === 'ar'
        ? `السلام عليكم ${AGENCY_CONFIG.brandName}، أود الاستفسار وطلب خدمة: {service}`
        : resolvedLang === 'fr'
          ? `Bonjour ${AGENCY_CONFIG.brandName}, je souhaite obtenir un devis personnalisé pour le service : {service}`
          : `Hello ${AGENCY_CONFIG.brandName}, I would like a custom quote for: {service}`;

  const firstLine = template
    .replace('{brand}', AGENCY_CONFIG.brandName)
    .replace('{service}', serviceTitle);

  const lines = [firstLine];
  if (city) {
    lines.push(
      resolvedLang === 'ar'
        ? `- المدينة / المطار : ${getLocationLabel(city, resolvedLang)}`
        : resolvedLang === 'fr'
          ? `- Ville / Aéroport : ${getLocationLabel(city, resolvedLang)}`
          : `- City / Airport: ${getLocationLabel(city, resolvedLang)}`
    );
  }
  if (notes && notes.trim()) {
    lines.push(
      resolvedLang === 'ar'
        ? `- تفاصيل إضافية : ${notes.trim()}`
        : resolvedLang === 'fr'
          ? `- Précisions : ${notes.trim()}`
          : `- Notes: ${notes.trim()}`
    );
  }

  const cleanedPhone = AGENCY_CONFIG.whatsappNumber.replace(/\s+/g, '');
  return `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
