import React from 'react';
import { Navigate, Route } from 'react-router-dom';
import { CatalogIndexPage } from '@backstage/plugin-catalog';
import { UserSettingsPage } from '@backstage/plugin-user-settings';
import {
  AlertDisplay,
  OAuthRequestDialog,
  SignInPage,
} from '@backstage/core-components';
import { createApp } from '@backstage/app-defaults';
import { AppRouter, FlatRoutes } from '@backstage/core-app-api';
import { getThemes } from '@red-hat-developer-hub/backstage-plugin-theme';
import {
  MyScorecardPage,
  CreateScorecardPage,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard';
import { myScorecardTranslations } from '@red-hat-developer-hub/backstage-plugin-my-scorecard/alpha';
import { Root } from './components/Root';

const app = createApp({
  themes: getThemes(),
  __experimentalTranslations: {
    availableLanguages: ['en', 'de', 'es', 'fr', 'it', 'ja'],
    resources: [myScorecardTranslations],
  },
  components: {
    SignInPage: props => <SignInPage {...props} auto providers={['guest']} />,
  },
} as any);

const routes = (
  <FlatRoutes>
    <Route path="/" element={<Navigate to="/my-scorecard" />} />
    <Route path="/my-scorecard" element={<MyScorecardPage />} />
    <Route path="/my-scorecard/create" element={<CreateScorecardPage />} />
    <Route path="/catalog" element={<CatalogIndexPage />} />
    <Route path="/settings" element={<UserSettingsPage />} />
  </FlatRoutes>
);

export default app.createRoot(
  <>
    <AlertDisplay />
    <OAuthRequestDialog />
    <AppRouter>
      <Root>{routes}</Root>
    </AppRouter>
  </>,
);
