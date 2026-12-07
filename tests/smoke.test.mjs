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
  isTextConfigured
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

test('Localization labels and placeholder contact guards work correctly', () => {
  assert.equal(getLocationLabel('marrakech-airport', 'ar'), 'مطار مراكش المنارة');
  assert.equal(getLocationLabel('marrakech-airport', 'fr'), 'Aéroport Marrakech Menara');
  assert.equal(isWhatsAppConfigured('0600000000'), false);
  assert.equal(isWhatsAppConfigured('212612345678'), true);
  assert.equal(isPhoneConfigured('+212612345678'), true);
  assert.equal(isEmailConfigured('contact@agence-exemple.ma'), false);
  assert.equal(isEmailConfigured('contact@ta3nkira2.ma'), true);
  assert.equal(isTextConfigured('À compléter'), false);
  assert.equal(isTextConfigured('Avenue Mohammed VI'), true);
});

test('Arabic and French translations share core namespaces and FAQ counts', () => {
  assert.ok(TRANSLATIONS.ar && TRANSLATIONS.fr);
  assert.equal(TRANSLATIONS.ar.faq.items.length, TRANSLATIONS.fr.faq.items.length);
  assert.equal(TRANSLATIONS.ar.why.items.length, TRANSLATIONS.fr.why.items.length);
  assert.equal(TRANSLATIONS.ar.testimonials.items.length, TRANSLATIONS.fr.testimonials.items.length);
  assert.ok(TRANSLATIONS.ar.cars.filterBtn && TRANSLATIONS.fr.cars.filterBtn);
  assert.ok(AGENCY_SERVICES.length >= 4);
});

test('All static and dynamic local asset paths exist with exact Linux casing', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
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

  assertExactCaseFileExists(AGENCY_CONFIG.branding.logo);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.logoWhite);
  assertExactCaseFileExists(AGENCY_CONFIG.branding.favicon);

  for (const car of FLEET_CARS) {
    assertExactCaseFileExists(car.image);
  }
  for (const rev of TRANSLATIONS.ar.testimonials.items) {
    assertExactCaseFileExists(rev.avatar);
  }
  for (const rev of TRANSLATIONS.fr.testimonials.items) {
    assertExactCaseFileExists(rev.avatar);
  }
});
