import { expect, test } from '@playwright/test';
import { assertSite, htmlRoutes, withRuntime } from '../support/runtime-server';
import { LOCALES, SITE } from '../../logic/site';
import { privacyPath } from '../../logic/language';

test('A1.3/A1.5/A1.6 production static routes, metadata, and assets resolve', async ({
  request,
}) => {
  await withRuntime(async ({ baseURL }) => {
    await assertSite(baseURL);
    for (const route of htmlRoutes()) {
      const response = await request.get(`${baseURL}${route}`);
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain(
        `href="${SITE.origin}${SITE.base}${route.slice(1)}"`
      );
      expect(html).toContain('hreflang="pt-BR"');
    }
    const sitemap = await request.get(`${baseURL}/sitemap.xml`);
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    for (const route of htmlRoutes())
      expect(sitemapText).toContain(
        `<loc>${SITE.origin}${SITE.base}${route.slice(1)}</loc>`
      );
    // A1.6: the address without its trailing slash also reaches the policy.
    for (const locale of LOCALES) {
      const policy = privacyPath(locale, SITE.base);
      const bare = await request.get(`${baseURL}${policy.slice(0, -1)}`);
      expect(bare.status()).toBe(200);
      expect(await bare.text()).toContain(
        `rel="canonical" href="${SITE.origin}${policy}"`
      );
    }
    const missing = await request.get(`${baseURL}/missing-page/`);
    expect(missing.status()).toBe(404);
    expect(await missing.text()).toContain('Page not found');
    for (const locale of ['en', 'es', 'pt']) {
      for (const screen of ['today', 'calendar', 'chart']) {
        const image = await request.get(
          `${baseURL}/screens/${locale}-${screen}.webp`
        );
        expect(image.status()).toBe(200);
        expect(image.headers()['content-type']).toContain('image/webp');
      }
    }
  });
});
