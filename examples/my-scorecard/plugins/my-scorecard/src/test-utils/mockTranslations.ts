import { myScorecardMessages } from '../translations/ref';

const flattenMessages = (
  obj: Record<string, any>,
  prefix = '',
): Record<string, string> => {
  return Object.entries(obj).reduce(
    (acc, [key, value]) => {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'object' && value !== null) {
        Object.assign(acc, flattenMessages(value, path));
      } else {
        acc[path] = String(value);
      }
      return acc;
    },
    {} as Record<string, string>,
  );
};

const flattenedMessages = flattenMessages(myScorecardMessages);

export const mockT = (key: string, params?: Record<string, any>) => {
  let message = flattenedMessages[key] || key;
  if (params) {
    for (const [paramKey, paramValue] of Object.entries(params)) {
      message = message.replace(
        new RegExp(`\\{\\{${paramKey}\\}\\}`, 'g'),
        String(paramValue),
      );
    }
  }
  return message;
};

export const mockUseTranslation = () => ({ t: mockT });
