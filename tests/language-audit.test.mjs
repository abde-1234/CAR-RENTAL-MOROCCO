import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { AGENCY_CONFIG } from '../js/config.js';
import { FLEET_CARS } from '../js/cars.js';
import { AGENCY_SERVICES } from '../js/services.js';
import { TRANSLATIONS } from '../js/translations.js';
import { isTextConfigured } from '../js/booking.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'fr', 'ar'];

const OPTIONAL_EMPTY_KEYS = new Set([
  'location.demoBadge',
  'location.mapNotConfiguredTitle',
  'location.mapNotConfiguredDesc'
]);

function collectLeaves(node, prefix = '', out = new Map()) {
  if (Array.isArray(node)) {
    out.set(`${prefix}.__length`, node.length);
    node.forEach((item, idx) => {
      collectLeaves(item, `${prefix}[${idx}]`, out);
    });
    return out;
  }
  if (node && typeof node === 'object') {
    for (const [key, val] of Object.entries(node)) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      collectLeaves(val, nextKey, out);
    }
    return out;
  }
  out.set(prefix, node);
  return out;
}

test('Language selector in index.html renders strictly EN | FR | AR with data-lang and no-translate guards', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const mainJs = fs.readFileSync(path.join(ROOT_DIR, 'js/main.js'), 'utf8');

  assert.ok(html.includes('<html lang="en" dir="ltr">'), 'HTML must default to lang="en" dir="ltr"');
  assert.ok(!html.includes('data-lang-option'), 'Old data-lang-option attribute must not remain in index.html');
  assert.ok(!mainJs.includes('data-lang-option'), 'Old data-lang-option attribute must not remain in js/main.js');

  const switchMatch = html.match(/<div[^>]*id="lang-switch"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(switchMatch, '#lang-switch container must exist in index.html');
  const switchOpenTag = switchMatch[0].slice(0, switchMatch[0].indexOf('>') + 1);
  assert.ok(switchOpenTag.includes('dir="ltr"'), '#lang-switch must enforce dir="ltr"');
  assert.ok(switchOpenTag.includes('translate="no"'), '#lang-switch must enforce translate="no"');
  assert.ok(switchOpenTag.includes('notranslate'), '#lang-switch must carry class notranslate');

  const btnRegex = /<button([^>]*)>([\s\S]*?)<\/button>/g;
  const buttons = [...switchMatch[1].matchAll(btnRegex)].map((m) => ({
    attrs: m[1],
    label: m[2].trim()
  }));

  assert.equal(buttons.length, 3, 'Language selector must contain exactly 3 buttons');
  assert.deepEqual(
    buttons.map((b) => b.label),
    ['EN', 'FR', 'AR'],
    'Language selector labels must be strictly EN, FR, AR without duplicates'
  );

  const expectedLangs = ['en', 'fr', 'ar'];
  buttons.forEach((btn, idx) => {
    const code = expectedLangs[idx];
    assert.ok(btn.attrs.includes(`data-lang="${code}"`), `Button ${idx} must have data-lang="${code}"`);
    assert.ok(btn.attrs.includes(`lang="${code}"`), `Button ${idx} must have lang="${code}"`);
    assert.ok(btn.attrs.includes('translate="no"'), `Button ${code} must have translate="no"`);
    assert.ok(btn.attrs.includes('notranslate'), `Button ${code} must have class notranslate`);
    if (code === 'en') {
      assert.ok(btn.attrs.includes('aria-pressed="true"'), 'EN must be active by default');
      assert.ok(btn.attrs.includes('is-selected'), 'EN must have is-selected class by default');
    } else {
      assert.ok(btn.attrs.includes('aria-pressed="false"'), `${code.toUpperCase()} must not be active by default`);
    }
  });
});

test('TRANSLATIONS has 100% key parity across EN, FR, and AR with zero missing or empty values', () => {
  assert.deepEqual(Object.keys(TRANSLATIONS).sort(), ['ar', 'en', 'fr']);
  const enLeaves = collectLeaves(TRANSLATIONS.en);
  const frLeaves = collectLeaves(TRANSLATIONS.fr);
  const arLeaves = collectLeaves(TRANSLATIONS.ar);

  for (const [key, enVal] of enLeaves.entries()) {
    assert.ok(frLeaves.has(key), `Missing FR translation key: ${key}`);
    assert.ok(arLeaves.has(key), `Missing AR translation key: ${key}`);

    const frVal = frLeaves.get(key);
    const arVal = arLeaves.get(key);
    if (typeof enVal === 'number') {
      assert.equal(frVal, enVal, `Length mismatch in FR for ${key}`);
      assert.equal(arVal, enVal, `Length mismatch in AR for ${key}`);
    } else if (!OPTIONAL_EMPTY_KEYS.has(key)) {
      assert.ok(typeof enVal === 'string' && enVal.trim().length > 0, `Empty EN value at ${key}`);
      assert.ok(typeof frVal === 'string' && frVal.trim().length > 0, `Empty FR value at ${key}`);
      assert.ok(typeof arVal === 'string' && arVal.trim().length > 0, `Empty AR value at ${key}`);
    }
  }

  for (const key of frLeaves.keys()) {
    assert.ok(enLeaves.has(key), `Extra FR-only translation key: ${key}`);
  }
  for (const key of arLeaves.keys()) {
    assert.ok(enLeaves.has(key), `Extra AR-only translation key: ${key}`);
  }
});

test('FLEET_CARS, AGENCY_SERVICES, and AGENCY_CONFIG contain complete EN/FR/AR entries and stay synchronized', () => {
  assert.equal(AGENCY_CONFIG.defaultLanguage, 'en');
  assert.equal(AGENCY_CONFIG.brandName, 'Ta3n Kira2 Sayarat');
  assert.equal(AGENCY_CONFIG.currency.en, 'MAD');
  assert.equal(AGENCY_CONFIG.currency.fr, 'MAD');
  assert.equal(AGENCY_CONFIG.currency.ar, 'درهم');

  for (const lang of LANGS) {
    assert.ok(AGENCY_CONFIG.branding.slogan[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.branding.footerDescription[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.legal.companyName[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.legal.registration.rc[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.legal.registration.ice[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.legal.registration.ifCode[lang].trim().length > 0);
    assert.ok(AGENCY_CONFIG.legal.terms[lang].length >= 2);
    assert.ok(AGENCY_CONFIG.legal.privacy[lang].length >= 2);
  }

  for (const loc of AGENCY_CONFIG.locations) {
    for (const lang of LANGS) {
      assert.ok(loc[lang] && loc[lang].trim().length > 0, `Location ${loc.id} missing ${lang}`);
    }
  }

  for (const cond of AGENCY_CONFIG.rentalConditions.items) {
    for (const lang of LANGS) {
      assert.ok(cond.label[lang] && cond.label[lang].trim().length > 0, `Condition ${cond.id} label missing ${lang}`);
      assert.ok(cond.value[lang] && cond.value[lang].trim().length > 0, `Condition ${cond.id} value missing ${lang}`);
    }
  }

  for (const car of FLEET_CARS) {
    for (const lang of LANGS) {
      assert.ok(car.description[lang] && car.description[lang].trim().length > 0, `${car.id} missing description.${lang}`);
      assert.equal(
        car.features[lang].length,
        car.features.en.length,
        `${car.id} features.${lang} count mismatch`
      );
      car.features[lang].forEach((feat, i) => {
        assert.ok(feat.trim().length > 0, `${car.id} empty feature[${i}] in ${lang}`);
      });
    }
  }

  assert.equal(AGENCY_SERVICES.length, TRANSLATIONS.en.services.items.length);
  AGENCY_SERVICES.forEach((service, idx) => {
    for (const lang of LANGS) {
      const tItem = TRANSLATIONS[lang].services.items[idx];
      assert.equal(tItem.id, service.id, `Service ID mismatch at index ${idx} for ${lang}`);
      assert.equal(tItem.title, service.title[lang], `Service title drift on ${service.id} (${lang})`);
      assert.equal(tItem.desc, service.description[lang], `Service desc drift on ${service.id} (${lang})`);
      assert.equal(tItem.details, service.details[lang], `Service details drift on ${service.id} (${lang})`);
      assert.deepEqual(tItem.highlights, service.highlights[lang], `Service highlights drift on ${service.id} (${lang})`);
      assert.ok(service.whatsappMessage[lang].includes('{service}'), `Missing {service} token on ${service.id} (${lang})`);
    }
  });
});

test('No mixed-language terms, ASCII French apostrophe leaks, or Arabic colon spacing regressions exist', () => {
  const configText = fs.readFileSync(path.join(ROOT_DIR, 'js/config.js'), 'utf8');
  const carsText = fs.readFileSync(path.join(ROOT_DIR, 'js/cars.js'), 'utf8');
  const bookingText = fs.readFileSync(path.join(ROOT_DIR, 'js/booking.js'), 'utf8');
  const translationsText = fs.readFileSync(path.join(ROOT_DIR, 'js/translations.js'), 'utf8');

  assert.ok(!configText.includes('(Caution)'), 'Mixed French (Caution) must not appear in Arabic config');
  assert.ok(!configText.includes('(Franchise)'), 'Mixed French (Franchise) must not appear in Arabic config');
  assert.ok(!carsText.includes('Idéale longs trajets'), 'Duster FR gender mismatch must stay fixed');
  assert.ok(!translationsText.includes('يتم تعويضها'), 'French calque يتم تعويضها must stay fixed');
  assert.ok(!bookingText.includes('السيارة :'), 'Arabic colon spacing must not have leading space');
  assert.equal(isTextConfigured(AGENCY_CONFIG.legal.registration.ar), false);
  assert.equal(isTextConfigured(AGENCY_CONFIG.legal.registration.rc.fr), false);
  assert.equal(isTextConfigured(AGENCY_CONFIG.legal.registration.rc.ar), false);
});
