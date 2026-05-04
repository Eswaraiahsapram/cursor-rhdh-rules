import {
  createPlugin,
  createApiFactory,
  fetchApiRef,
  discoveryApiRef,
  createRoutableExtension,
} from '@backstage/core-plugin-api';
import { rootRouteRef, createScorecardRouteRef } from './routes';
import { myScorecardApiRef } from './api/types';
import { MyScorecardApiClient } from './api/MyScorecardApiClient';
import { myScorecardTranslations } from './translations';

export const myScorecardPlugin = createPlugin({
  id: 'my-scorecard',
  routes: {
    root: rootRouteRef,
    create: createScorecardRouteRef,
  },
  apis: [
    createApiFactory({
      api: myScorecardApiRef,
      deps: { fetchApi: fetchApiRef, discoveryApi: discoveryApiRef },
      factory: ({ fetchApi, discoveryApi }) =>
        new MyScorecardApiClient({ fetchApi, discoveryApi }),
    }),
  ],
  __experimentalTranslations: {
    availableLanguages: ['en', 'de', 'es', 'fr', 'it', 'ja'],
    resources: [myScorecardTranslations],
  },
} as any);

export const MyScorecardPage = myScorecardPlugin.provide(
  createRoutableExtension({
    name: 'MyScorecardPage',
    component: () =>
      import('./components/MyScorecardPage/MyScorecardPage').then(
        m => m.MyScorecardPage,
      ),
    mountPoint: rootRouteRef,
  }),
);

export const CreateScorecardPage = myScorecardPlugin.provide(
  createRoutableExtension({
    name: 'CreateScorecardPage',
    component: () =>
      import('./components/CreateScorecardPage/CreateScorecardPage').then(
        m => m.CreateScorecardPage,
      ),
    mountPoint: createScorecardRouteRef,
  }),
);
