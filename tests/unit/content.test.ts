import { describe, expect, test } from 'vitest';
import { content } from '../../logic/content';
import { LOCALES, SITE } from '../../logic/site';
import { shape } from './support/shape';

describe('complete localized product content (A1.1)', () => {
  test.each(LOCALES)(
    '%s gives both reproductive goals equal content',
    (locale) => {
      const goals = content[locale].goals;
      expect(goals.items.map((goal) => goal.id)).toEqual([
        'trying_to_conceive',
        'avoiding_pregnancy',
      ]);
      for (const goal of goals.items) {
        expect(goal.title.length).toBeGreaterThan(5);
        expect(goal.body.length).toBeGreaterThan(30);
        expect(goal.alt.length).toBeGreaterThan(30);
      }
      expect(goals.limit.length).toBeGreaterThan(100);
    }
  );
  test('uses the approved Portuguese identity and audience', () => {
    expect(`${content.pt.hero.first} ${content.pt.hero.second}`).toBe(
      'Seu ciclo. Seus planos.'
    );
    expect(content.pt.hero.body).toBe(
      'Para mulheres que querem engravidar e mulheres que buscam planejamento familiar.'
    );
  });
  test.each(LOCALES)('%s contains every English field', (locale) => {
    expect(shape(content[locale])).toEqual(shape(content.en));
    expect(content[locale].features).toHaveLength(3);
    expect(content[locale].faq).toHaveLength(4);
    expect(content[locale].disclaimer.length).toBeGreaterThan(100);
  });
  test('defines the deployed web app destination once (A1.4)', () => {
    expect(SITE.webApp).toBe('https://cecilia-web-production.up.railway.app/');
  });
  test.each(LOCALES)('%s explains current platform availability', (locale) => {
    const copy = content[locale];
    expect(copy.beta.downloadLabel.length).toBeGreaterThan(5);
    expect(copy.beta.androidTitle).toBe('Android');
    expect(copy.beta.androidBody).toContain('Firebase App Distribution');
    expect(copy.beta.androidAction).toContain('Firebase');
    expect(copy.beta.androidBody).not.toContain('prepar');
    expect(copy.hero.note).toContain('Android');
    expect(copy.hero.note).toContain('iPhone');
  });
  test.each(LOCALES)(
    '%s offers iPhone on the App Store with no TestFlight text (A1.4)',
    (locale) => {
      const copy = content[locale];
      expect(copy.beta.iosTitle).toBe('iPhone · iOS');
      expect(copy.beta.iosBody).toContain('App Store');
      expect(copy.beta.iosAction).toContain('App Store');
      expect(copy.beta.iosAction.length).toBeGreaterThan(5);
      expect(JSON.stringify(copy)).not.toContain('TestFlight');
      expect(copy.hero.note).not.toMatch(/coming soon|em breve|muy pronto/i);
    }
  );
  test('defines the public Android self-enrollment invitation once (A1.4)', () => {
    expect(SITE.androidInvite).toBe(
      'https://appdistribution.firebase.dev/i/650e791b9c851d73'
    );
  });
  test('defines the public Apple App Store destination once (A1.4)', () => {
    expect(SITE.iosAppStore).toBe('https://apps.apple.com/app/id6824284529');
    expect(Object.values(SITE).join(' ')).not.toContain('testflight');
  });
  test('serves the custom domain at its root (A1.3)', () => {
    expect(SITE.origin).toBe('https://mariacecilia.app');
    expect(SITE.base).toBe('/');
  });
});
