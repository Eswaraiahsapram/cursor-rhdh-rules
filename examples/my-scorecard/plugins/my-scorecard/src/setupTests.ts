import '@testing-library/jest-dom';
import { mockUseTranslation } from './test-utils/mockTranslations';

jest.mock('./hooks/useTranslation', () => ({
  useTranslation: mockUseTranslation,
}));
