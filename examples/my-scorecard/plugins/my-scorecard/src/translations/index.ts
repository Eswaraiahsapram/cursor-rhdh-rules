import { createTranslationResource } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

export const myScorecardTranslations = createTranslationResource({
  ref: myScorecardTranslationRef,
  translations: {
    de: () => import('./de'),
    es: () => import('./es'),
    fr: () => import('./fr'),
    it: () => import('./it'),
    ja: () => import('./ja'),
  },
});

export { myScorecardTranslationRef };
