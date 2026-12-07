import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { AGENCY_CONFIG } from '../js/config.js';
import { FLEET_CARS } from '../js/cars.js';
import { AGENCY_SERVICES } from '../js/services.js';
import { TRANSLATIONS } from '../js/translations.js';
import {
  toISODate,
  isPastDate,
  calculateRentalDays,
  calculatePricingBreakdown,
  getLocationLabel,
  isWhatsAppConfigured,
  isPhoneConfigured,
  isEmailConfigured,
  isTextConfigured,
  buildBookingWhatsAppUrl,
  buildServiceWhatsAppUrl
} from '../js/booking.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function assertExactCaseFileExists(relativeWebPath) {
  const cleanRel = relativeWebPath.replace(/^\/+/, '');
  const segments = cleanRel.split('/');
  let currentDir = ROOT_DIR;

  for (const segment of segments) {
    const entries = fs.readdirSync(currentDir);
    assert.ok(
      entries.includes(segment),
      `Missing or case-mismatched path segment "${segment}" for asset "${relativeWebPath}"`
    );
    currentDir = path.join(currentDir, segment);
  }
  assert.ok(fs.statSync(currentDir).isFile(), `Expected file at "${relativeWebPath}"`);
}

test('Date formatting and past-date validation', () => {
  assert.equal(toISODate(new Date(2026, 11, 7)), '2026-12-07');
  assert.equal(isPastDate('2026-12-06', '2026-12-07'), true);
  assert.equal(isPastDate('2026-12-07', '2026-12-07'), false);
  assert.equal(isPastDate('2026-12-08', '2026-12-07'), false);
});

test('Rental duration respects grace hours and rejects invalid ranges', () => {
  assert.equal(calculateRentalDays('2026-12-10', '2026-12-13', '10:00', '10:00'), 3);
  assert.equal(calculateRentalDays('2026-12-10', '2026-12-13', '10:00', '12:00'), 3);
  assert.equal(calculateRentalDays('2026-12-10', '2026-12-13', '10:00', '14:00'), 4);
  assert.equal(calculateRentalDays('2026-12-13', '2026-12-10', '10:00', '10:00'), -1);
  assert.equal(calculateRentalDays('', '2026-12-13'), null);
});

test('Pricing breakdown computes daily total cleanly', () => {
  const clio = FLEET_CARS.find((c) => c.id === 'renault-clio');
  assert.ok(clio, 'Renault Clio should exist in FLEET_CARS');
  const breakdown = calculatePricingBreakdown(clio, 4, []);
  assert.equal(breakdown.days, 4);
  assert.equal(breakdown.appliedRateType, 'daily');
  assert.equal(breakdown.basePrice, clio.pricePerDay * 4);
  assert.equal(breakdown.totalPrice, clio.pricePerDay * 4);
});

test('Default language is English and localization guards work across EN/FR/AR', () => {
  assert.equal(AGENCY_CONFIG.defaultLanguage, 'en');
  assert.equal(getLocationLabel('marrakech-airport', 'en'), 'Marrakech Menara Airport');
  assert.equal(getLocationLabel('marrakech-airport', 'fr'), 'Aéroport Marrakech Menara');
  assert.equal(getLocationLabel('marrakech-airport', 'ar'), 'مطار مراكش المنارة');
  assert.equal(isWhatsAppConfigured('0600000000'), false);
  assert.equal(isWhatsAppConfigured('212612345678'), true);
  assert.equal(isPhoneConfigured('+212612345678'), true);
  assert.equal(isEmailConfigured('contact@agence-exemple.ma'), false);
  assert.equal(isEmailConfigured('contact@ta3nkira2.ma'), true);
  assert.equal(isTextConfigured('À compléter'), false);
  assert.equal(isTextConfigured('To be completed'), false);
  assert.equal(isTextConfigured('Avenue Mohammed VI'), true);
});

test('WhatsApp message builders handle EN, FR, and AR safely', () => {
  const clio = FLEET_CARS.find((c) => c.id === 'renault-clio');
  const service = AGENCY_SERVICES[0];
  for (const lang of ['en', 'fr', 'ar']) {
    const carUrl = buildBookingWhatsAppUrl({
      lang,
      car: clio,
      pickupLocation: 'marrakech-airport',
      returnLocation: 'marrakech-airport',
      pickupDate: '2026-12-15',
      returnDate: '2026-12-18',
      pickupTime: '10:00',
      returnTime: '10:00',
      days: 3
    });
    const svcUrl = buildServiceWhatsAppUrl(service, lang, { city: 'casablanca-airport', notes: 'Flight test' });
    if (isWhatsAppConfigured()) {
      assert.ok(carUrl && carUrl.startsWith('https://wa.me/'));
      assert.ok(svcUrl && svcUrl.startsWith('https://wa.me/'));
    } else {
      assert.equal(carUrl, null);
      assert.equal(svcUrl, null);
    }
  }
});

test('English, French, and Arabic translations share core namespaces and counts', () => {
  assert.ok(TRANSLATIONS.en && TRANSLATIONS.fr && TRANSLATIONS.ar);
  assert.equal(TRANSLATIONS.en.faq.items.length, TRANSLATIONS.fr.faq.items.length);
  assert.equal(TRANSLATIONS.en.faq.items.length, TRANSLATIONS.ar.faq.items.length);
  assert.equal(TRANSLATIONS.en.why.items.length, TRANSLATIONS.fr.why.items.length);
  assert.equal(TRANSLATIONS.en.why.items.length, TRANSLATIONS.ar.why.items.length);
  assert.equal(TRANSLATIONS.en.testimonials.items.length, TRANSLATIONS.fr.testimonials.items.length);
  assert.equal(TRANSLATIONS.en.testimonials.items.length, TRANSLATIONS.ar.testimonials.items.length);
  assert.equal(TRANSLATIONS.en.nav.advantages, 'About Us');
  assert.ok(TRANSLATIONS.en.cars.filterBtn && TRANSLATIONS.fr.cars.filterBtn && TRANSLATIONS.ar.cars.filterBtn);
  assert.ok(AGENCY_SERVICES.length >= 4);
});

test('All static, dynamic, logo, and standardized icon asset paths exist with exact Linux casing', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  assert.ok(html.includes('<html lang="en" dir="ltr">'), 'HTML should default to English LTR');
  assert.ok(html.includes('id="lang-switch"'), 'Header should contain segmented language switcher');
  assert.ok(!html.includes('steps-timeline-mobile'), 'Vertical mobile road markup should not exist');
  assert.ok(html.includes('id="cars-filters-toggle"'), 'Collapsible fleet filter toggle should exist');

  const attrRegex = /(?:src|href|srcset)="(\/(?:assets|src\/assets|css|js)\/[^"]+)"/g;
  const htmlPaths = new Set();
  for (const match of html.matchAll(attrRegex)) {
    htmlPaths.add(match[1]);
  }
  assert.ok(htmlPaths.size > 0, 'Expected local asset references in index.html');
  for (const p of htmlPaths) {
    assertExactCaseFileExists(p);
  }

  const expectedLogos = [
    '/assets/logo/logo-primary.svg',
    '/assets/logo/logo-white.svg',
    '/assets/logo/logo-icon.svg',
    '/assets/logo/logo-transparent.png',
    '/assets/logo/favicon.svg'
  ];
  for (const logoPath of expectedLogos) {
    assertExactCaseFileExists(logoPath);
  }

  assertExactCaseFileExists(AGENCY_CONFIG.branding.logo);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.logoWhite);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.logoIcon);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.logoTransparent);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.favicon);

  const expectedIcons = [
    'ac.svg',
    'arrow.svg',
    'calendar.svg',
    'car-tab.svg',
    'check.svg',
    'clock.svg',
    'close.svg',
    'doors.svg',
    'facebook.svg',
    'fuel.svg',
    'instagram.svg',
    'luggage.svg',
    'mail.svg',
    'map-pin.svg',
    'menu.svg',
    'phone.svg',
    'road-car.svg',
    'search.svg',
    'seats.svg',
    'shield.svg',
    'tiktok.svg',
    'transmission.svg',
    'whatsapp.svg'
  ];
  for (const iconFile of expectedIcons) {
    assertExactCaseFileExists(`/assets/icons/${iconFile}`);
  }

  for (const car of FLEET_CARS) {
    assertExactCaseFileExists(car.image);
  }
  for (const lang of ['en', 'fr', 'ar']) {
    for (const rev of TRANSLATIONS[lang].testimonials.items) {
      assertExactCaseFileExists(rev.avatar);
    }
  }
});
