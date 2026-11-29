import type { PrivacyContent } from '../../types/site';
import { en as product } from '../content/en';
import { CONTROLLER_TOKEN, EMAIL_TOKEN } from './tokens';

export const en: PrivacyContent = {
  title: 'Privacy policy',
  description:
    'What data the Cecilia app collects, why, who processes it on Cecilia’s behalf, how it is protected, and how to access or delete it.',
  effectiveLabel: 'Effective date',
  intro:
    'This policy explains, in plain language, what data the Cecilia app collects, why it is used, who processes it, and the choices you have.',
  sections: [
    {
      id: 'controller',
      heading: 'Who is responsible',
      blocks: [
        `${CONTROLLER_TOKEN}, an individual developer, is responsible for your data (the data controller). For any privacy question or request, write to ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'collected',
      heading: 'What Cecilia collects',
      blocks: [
        'Cecilia collects only the following data:',
        [
          'Account data from sign-in: your email address, first name, and an internal user ID.',
          'The profile you enter: birth year, typical cycle and period lengths, reproductive goal, method, language, temperature unit, and the time you accepted the medical disclaimer.',
          'Your periods: start and end dates.',
          'The daily observations you choose to log: basal body temperature, cervical mucus, luteinizing hormone (LH) test result, intercourse (none, protected, or unprotected), and a free-text note.',
        ],
      ],
    },
    {
      id: 'purpose',
      heading: 'Why Cecilia uses your data',
      blocks: [
        'Cecilia uses your data only to provide the app: to show your records and to compute your fertility forecast. It is not used for anything else.',
      ],
    },
    {
      id: 'limits',
      heading: 'What Cecilia does not do',
      blocks: [
        [
          'No advertising.',
          'No analytics.',
          'No tracking across apps or websites.',
          'No selling or renting of your data.',
          'No sharing of your health data with anyone for advertising or marketing.',
          'Your health data is not stored in iCloud.',
        ],
      ],
    },
    {
      id: 'providers',
      heading: 'Service providers',
      blocks: [
        'These service providers process data on Cecilia’s behalf:',
        [
          'WorkOS handles sign-in. If you choose Google, Microsoft, GitHub, or Apple to sign in, that provider also takes part in signing you in.',
          'Railway hosts Cecilia’s server, database, and web app, where your records are stored.',
        ],
        'This website is hosted on Cloudflare Pages and has no analytics, forms, or tracking.',
      ],
    },
    {
      id: 'security',
      heading: 'How your data is protected',
      blocks: [
        [
          'Connections use HTTPS.',
          'Your sign-in session token is kept in your device’s secure storage: Keychain on Apple devices, and encrypted storage on Android and the web. Cecilia’s server stores only a one-way hash (SHA-256) of it.',
          'Each user can see only her own records.',
        ],
      ],
    },
    {
      id: 'retention',
      heading: 'How long data is kept and how to delete it',
      blocks: [
        'Your data is kept while your account exists.',
        'In Settings → Delete account, you can permanently delete your account. This removes your account, sessions, profile, periods, and observations from Cecilia’s database at once.',
        `You can also ask for deletion by writing to ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'rights',
      heading: 'Your rights',
      blocks: [
        'Under Brazil’s General Data Protection Law (Lei Geral de Proteção de Dados, LGPD) and similar laws where you live, you may ask to:',
        [
          'confirm whether your data is processed;',
          'access your data;',
          'correct your data;',
          'delete your data;',
          'learn who your data is shared with;',
          'withdraw your consent.',
        ],
        `To make any of these requests, write to ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'medical',
      heading: 'Medical note',
      blocks: [product.disclaimer],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: [
        'This policy may be updated. When it is, the effective date at the top of this page changes.',
      ],
    },
  ],
};
