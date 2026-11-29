// Proves tests/bdd/features/privacy.feature (SDOC A1.6).
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../../support/fixtures';
import { content } from '../../../logic/content';
import { privacy, formatPolicyDate } from '../../../logic/privacy';
import { privacyPath } from '../../../logic/language';
import { PRIVACY, SITE } from '../../../logic/site';
import type { Locale } from '../../../types/site';

const { Given, When, Then } = createBdd(test);

async function pageLocale(page: import('@playwright/test').Page) {
  const language = await page.locator('html').getAttribute('lang');
  const locale = (Object.keys(content) as Locale[]).find(
    (key) => content[key].language === language
  );
  expect(locale).toBeDefined();
  return locale!;
}

Given(
  'I open the privacy policy in {string}',
  async ({ page, siteURL }, locale: string) => {
    await page.goto(`${siteURL}${privacyPath(locale as Locale, SITE.base)}`);
  }
);
When('I follow the privacy policy link in the footer', async ({ page }) => {
  await page.locator('.site-footer [data-privacy-link]').click();
});
Then(
  'the privacy policy page in {string} is displayed',
  async ({ page }, locale: string) => {
    const typed = locale as Locale;
    expect(new URL(page.url()).pathname).toBe(privacyPath(typed, SITE.base));
    await expect(page.locator('html')).toHaveAttribute(
      'lang',
      content[typed].language
    );
    await expect(page.locator('h1')).toHaveText(privacy[typed].title);
    await expect(
      page.locator('.site-footer [data-privacy-link]')
    ).toHaveAttribute('aria-current', 'page');
  }
);
Then(
  'it shows the effective date and the privacy contact',
  async ({ page }) => {
    const locale = await pageLocale(page);
    const time = page.locator('.policy-effective time');
    await expect(time).toHaveAttribute('datetime', PRIVACY.effective);
    await expect(time).toHaveText(
      formatPolicyDate(PRIVACY.effective, content[locale].language)
    );
    const contacts = page.locator(`main a[href="mailto:${PRIVACY.contact}"]`);
    expect(await contacts.count()).toBeGreaterThanOrEqual(3);
    for (const contact of await contacts.all())
      await expect(contact).toHaveText(PRIVACY.contact);
    await expect(page.locator('main')).toContainText(PRIVACY.controller);
  }
);
Then('every privacy policy section is present', async ({ page }) => {
  const locale = await pageLocale(page);
  const sections = page.locator('.policy section');
  await expect(sections).toHaveCount(privacy[locale].sections.length);
  for (const [index, section] of privacy[locale].sections.entries()) {
    await expect(sections.nth(index)).toHaveAttribute('id', section.id);
    await expect(sections.nth(index).locator('h2')).toHaveText(section.heading);
    await expect(sections.nth(index)).toBeVisible();
  }
});
Then(
  "the medical note repeats the site's medical disclaimer",
  async ({ page }) => {
    const locale = await pageLocale(page);
    await expect(page.locator('#medical p')).toHaveText(
      content[locale].disclaimer
    );
  }
);
