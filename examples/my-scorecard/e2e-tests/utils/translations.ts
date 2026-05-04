/* eslint-disable @backstage/no-relative-monorepo-imports */
import { myScorecardMessages } from '../../plugins/my-scorecard/src/translations/ref';
import myScorecardTranslationDe from '../../plugins/my-scorecard/src/translations/de';
import myScorecardTranslationEs from '../../plugins/my-scorecard/src/translations/es';
import myScorecardTranslationFr from '../../plugins/my-scorecard/src/translations/fr';
import myScorecardTranslationIt from '../../plugins/my-scorecard/src/translations/it';
import myScorecardTranslationJa from '../../plugins/my-scorecard/src/translations/ja';

type TranslationMap = Record<string, string>;

function transform(flatMessages: TranslationMap): typeof myScorecardMessages {
  const result: any = {};
  for (const [key, value] of Object.entries(flatMessages)) {
    const parts = key.split('.');
    let current = result;
    for (let i = 0; i < parts.length - 1; i++) {
      current[parts[i]] = current[parts[i]] || {};
      current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = value;
  }
  return result;
}

export function getTranslations(locale: string) {
  switch (locale) {
    case 'en':
      return myScorecardMessages;
    case 'de':
      return transform(myScorecardTranslationDe.messages);
    case 'es':
      return transform(myScorecardTranslationEs.messages);
    case 'fr':
      return transform(myScorecardTranslationFr.messages);
    case 'it':
      return transform(myScorecardTranslationIt.messages);
    case 'ja':
      return transform(myScorecardTranslationJa.messages);
    default:
      return myScorecardMessages;
  }
}

export function replaceTemplate(
  template: string,
  replacements: Record<string, string | number>,
): string {
  let result = template;
  for (const [key, value] of Object.entries(replacements)) {
    result = result.replaceAll(`{{${key}}}`, String(value));
  }
  return result;
}
