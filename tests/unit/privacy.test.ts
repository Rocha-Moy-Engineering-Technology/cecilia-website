// Proves SDOC A1.6: complete, fact-identical privacy policy in every locale.
import { describe, expect, test } from 'vitest';
import { content } from '../../logic/content';
import { privacyPath } from '../../logic/language';
import {
  EMAIL_TOKEN,
  CONTROLLER_TOKEN,
  formatPolicyDate,
  policyText,
  privacy,
} from '../../logic/privacy';
import { LOCALES, PRIVACY } from '../../logic/site';
import type { Locale, PrivacySection } from '../../types/site';
import { shape } from './support/shape';

const SECTION_IDS = [
  'controller',
  'collected',
  'purpose',
  'limits',
  'providers',
  'security',
  'retention',
  'rights',
  'medical',
  'changes',
];

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (typeof value === 'object' && value !== null)
    return Object.values(value).flatMap(strings);
  return [];
}

function section(locale: Locale, id: string): PrivacySection {
  const found = privacy[locale].sections.find((item) => item.id === id);
  expect(found).toBeDefined();
  return found!;
}

describe('privacy policy facts are defined once (A1.6)', () => {
  test('names the owner-verified controller, contact, and effective date', () => {
    expect(PRIVACY.controller).toBe('Pedro Moy');
    expect(PRIVACY.contact).toBe('phrmoy@gmail.com');
    expect(PRIVACY.effective).toBe('2026-11-29');
  });
  test.each(LOCALES)('builds the fixed %s policy address', (locale) => {
    expect(privacyPath(locale, '/')).toBe(`/${locale}/privacy/`);
    expect(privacyPath(locale, '/cecilia-website/')).toBe(
      `/cecilia-website/${locale}/privacy/`
    );
  });
});

describe('effective date formatting (A1.6)', () => {
  test.each([
    ['en', 'November 29, 2026'],
    ['es', '29 de noviembre de 2026'],
    ['pt-BR', '29 de novembro de 2026'],
  ])('formats the effective date for %s', (language, expected) => {
    expect(formatPolicyDate(PRIVACY.effective, language)).toBe(expected);
  });
  test('formats the calendar date without shifting across time zones', () => {
    expect(formatPolicyDate('2026-01-01', 'en')).toBe('January 1, 2026');
    expect(formatPolicyDate('2026-12-31', 'en')).toBe('December 31, 2026');
  });
});

describe('policy text placeholders (A1.6)', () => {
  test('keeps text without placeholders as one segment', () => {
    expect(policyText('Plain text.')).toEqual(['Plain text.']);
    expect(policyText('')).toEqual(['']);
  });
  test('splits around each contact email placeholder', () => {
    expect(policyText(`Write to ${EMAIL_TOKEN}.`)).toEqual(['Write to ', '.']);
    expect(policyText(`${EMAIL_TOKEN} or ${EMAIL_TOKEN}`)).toEqual([
      '',
      ' or ',
      '',
    ]);
  });
  test('substitutes the controller name everywhere', () => {
    expect(policyText(`${CONTROLLER_TOKEN} and ${CONTROLLER_TOKEN}`)).toEqual([
      'Pedro Moy and Pedro Moy',
    ]);
    expect(policyText(`${CONTROLLER_TOKEN}: ${EMAIL_TOKEN}`)).toEqual([
      'Pedro Moy: ',
      '',
    ]);
  });
  test('leaves look-alike braces untouched', () => {
    expect(policyText('{mail} {emails} {Email}')).toEqual([
      '{mail} {emails} {Email}',
    ]);
  });
  test('handles long text quickly', () => {
    const long = `${'a'.repeat(100_000)}${EMAIL_TOKEN}`.repeat(50);
    const started = performance.now();
    expect(policyText(long)).toHaveLength(51);
    expect(performance.now() - started).toBeLessThan(200);
  });
});

describe('complete localized privacy policy (A1.6)', () => {
  test.each(LOCALES)('%s has every English field and section', (locale) => {
    expect(shape(privacy[locale])).toEqual(shape(privacy.en));
    expect(privacy[locale].sections.map((item) => item.id)).toEqual(
      SECTION_IDS
    );
    for (const item of privacy[locale].sections) {
      expect(item.heading.length).toBeGreaterThan(3);
      expect(item.blocks.length).toBeGreaterThan(0);
    }
    expect(privacy[locale].title.length).toBeGreaterThan(5);
    expect(privacy[locale].description.length).toBeGreaterThan(40);
    expect(privacy[locale].effectiveLabel.length).toBeGreaterThan(5);
  });
  test.each(LOCALES)('%s reuses the product medical disclaimer', (locale) => {
    expect(section(locale, 'medical').blocks).toEqual([
      content[locale].disclaimer,
    ]);
  });
  test.each(LOCALES)('%s takes contact facts only from PRIVACY', (locale) => {
    const text = strings(privacy[locale]).join('\n');
    expect(text).not.toContain(PRIVACY.contact);
    expect(text).not.toContain(PRIVACY.controller);
    for (const id of ['controller', 'retention', 'rights'])
      expect(strings(section(locale, id)).join('\n')).toContain(EMAIL_TOKEN);
    expect(strings(section(locale, 'controller')).join('\n')).toContain(
      CONTROLLER_TOKEN
    );
  });
  test.each(LOCALES)(
    '%s states every verified provider and safeguard',
    (locale) => {
      const text = strings(privacy[locale]).join('\n');
      for (const fact of [
        'WorkOS',
        'Google',
        'Microsoft',
        'GitHub',
        'Apple',
        'Railway',
        'Cloudflare Pages',
        'HTTPS',
        'Keychain',
        'Android',
        'SHA-256',
        'iCloud',
        'LGPD',
        'Lei Geral de Proteção de Dados',
      ])
        expect(text).toContain(fact);
    }
  );
  test.each(LOCALES)(
    '%s makes no claim outside the verified facts',
    (locale) => {
      const text = strings(privacy[locale]).join('\n').toLowerCase();
      for (const forbidden of [
        'hipaa',
        'backup',
        'copia de seguridad',
        'cópia de segurança',
        'children',
        'niños',
        'crianças',
        'certif',
        'united states',
        'estados unidos',
        'europe',
        'region',
      ])
        expect(text).not.toContain(forbidden);
    }
  );
  test.each(LOCALES)('%s lists the same data, limits, and rights', (locale) => {
    for (const id of ['collected', 'limits', 'providers', 'security', 'rights'])
      expect(shape(section(locale, id))).toEqual(shape(section('en', id)));
    expect(section(locale, 'collected').blocks.flat().length).toBe(
      section('en', 'collected').blocks.flat().length
    );
  });
});
