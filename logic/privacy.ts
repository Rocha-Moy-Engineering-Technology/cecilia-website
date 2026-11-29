import { en } from './privacy/en';
import { es } from './privacy/es';
import { pt } from './privacy/pt';
import { CONTROLLER_TOKEN, EMAIL_TOKEN } from './privacy/tokens';
import { PRIVACY } from './site';

export const privacy = { en, es, pt } as const;

export { CONTROLLER_TOKEN, EMAIL_TOKEN };

// Returns the text split around each email placeholder; the page renders the
// contact link between consecutive segments.
export function policyText(text: string): readonly string[] {
  return text
    .replaceAll(CONTROLLER_TOKEN, PRIVACY.controller)
    .split(EMAIL_TOKEN);
}

export function formatPolicyDate(isoDate: string, language: string): string {
  return new Intl.DateTimeFormat(language, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
