import React from 'react';
import { PageBlueprint } from '@backstage/frontend-plugin-api';
import { rootRouteRef } from '../../routes';

export const myScorecardPage = PageBlueprint.make({
  params: {
    path: '/my-scorecard',
    routeRef: rootRouteRef,
    loader: () =>
      import('../../components/MyScorecardPage/MyScorecardPage').then(m => (
        <m.MyScorecardPage />
      )),
  },
});
