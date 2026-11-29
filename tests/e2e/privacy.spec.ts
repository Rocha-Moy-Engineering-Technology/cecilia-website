// Proves tests/bdd/features/privacy.feature and SDOC A1.6.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { captureRoute, withRuntime } from '../support/runtime-server';
import { content } from '../../logic/content';
import { privacyPath } from '../../logic/language';
import { formatPolicyDate, privacy } from '../../logic/privacy';
import { LOCALES, PRIVACY, SITE } from '../../logic/site';

for (const locale of LOCALES) {
  for (const width of [1440, 390]) {
    test(`A1.6 ${locale} privacy policy at ${width}px is complete, linked, and accessible`, async ({
      page,
    }) => {
      await withRuntime(async ({ baseURL }) => {
        await page.setViewportSize({
          width,
          height: width === 390 ? 740 : 960,
        });
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        const path = privacyPath(locale, SITE.base);
        const response = await page.goto(`${baseURL}${path}`);
        expect(response?.status()).toBe(200);
        const policy = privacy[locale];
        await expect(page.locator('html')).toHaveAttribute(
          'lang',
          content[locale].language
        );
        await expect(page).toHaveTitle(`${policy.title} · Cecilia`);
        await expect(page.locator('h1')).toHaveText(policy.title);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          'href',
          `${SITE.origin}${path}`
        );
        for (const language of LOCALES) {
          const hreflang = content[language].language;
          await expect(
            page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)
          ).toHaveAttribute(
            'href',
            `${SITE.origin}${privacyPath(language, SITE.base)}`
          );
          await expect(
            page.locator(`.language-nav a[lang="${hreflang}"]`)
          ).toHaveAttribute('href', privacyPath(language, SITE.base));
        }
        await expect(
          page.locator('link[rel="alternate"][hreflang="x-default"]')
        ).toHaveAttribute(
          'href',
          `${SITE.origin}${privacyPath('en', SITE.base)}`
        );
        await expect(page.locator('.policy-effective')).toHaveText(
          `${policy.effectiveLabel}: ${formatPolicyDate(PRIVACY.effective, content[locale].language)}`
        );
        // Every list keeps visible bullet markers despite the CSS reset.
        for (const list of await page.locator('.policy ul').all())
          expect(
            await list.evaluate(
              (element) => getComputedStyle(element).listStyleType
            )
          ).toBe('disc');
        await expect(page.locator('main a[href^="mailto:"]')).toHaveCount(3);
        await expect(
          page.locator('.site-footer [data-privacy-link]')
        ).toHaveAttribute('aria-current', 'page');
        expect(
          (
            await new AxeBuilder({ page })
              .withTags(['wcag2a', 'wcag2aa'])
              .analyze()
          ).violations
        ).toEqual([]);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth
          )
        ).toBe(true);
        await captureRoute(page, `privacy-${locale}-${width}`, '/');
        await page.locator('.section-nav a').last().click();
        await expect(page).toHaveURL(`${baseURL}/${locale}/#beta`);
        await expect(page.locator('#beta')).toBeInViewport();
        expect(errors).toEqual([]);
      });
    });
  }
}

test('A1.6 the policy is reachable by keyboard from the product footer', async ({
  page,
}) => {
  await withRuntime(async ({ baseURL }) => {
    await page.goto(`${baseURL}/es/`);
    await page.locator('.site-footer [data-privacy-link]').focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(`${baseURL}${privacyPath('es', SITE.base)}`);
    await expect(page.locator('h1')).toHaveText(privacy.es.title);
  });
});
