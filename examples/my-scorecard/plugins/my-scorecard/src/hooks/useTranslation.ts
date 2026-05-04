import {
  useTranslationRef,
  type TranslationFunction,
} from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from '../translations';

export const useTranslation = (): {
  t: TranslationFunction<typeof myScorecardTranslationRef.T>;
} => useTranslationRef(myScorecardTranslationRef);
