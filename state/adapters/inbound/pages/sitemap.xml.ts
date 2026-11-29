import { LOCALES, SITE } from '../../../../logic/site';
import { localePath, privacyPath } from '../../../../logic/language';
export const prerender = true;
export function GET() {
  const urls = LOCALES.flatMap((locale) => [
    localePath(locale, SITE.base),
    privacyPath(locale, SITE.base),
  ])
    .map((path) => `<url><loc>${SITE.origin}${path}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
