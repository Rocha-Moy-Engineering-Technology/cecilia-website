import { expect, test } from 'vitest';
import { GET } from '../../state/adapters/inbound/pages/sitemap.xml';

test('sitemap adapter exposes every stable locale and policy URL (A1.3/A1.6)', async () => {
  const response = GET();
  expect(response.headers.get('content-type')).toBe('application/xml');
  const xml = await response.text();
  for (const locale of ['en', 'es', 'pt']) {
    expect(xml).toContain(`<loc>https://mariacecilia.app/${locale}/</loc>`);
    expect(xml).toContain(
      `<loc>https://mariacecilia.app/${locale}/privacy/</loc>`
    );
  }
  expect(xml.match(/<url>/g)).toHaveLength(6);
});
