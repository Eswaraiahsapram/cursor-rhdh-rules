import React from 'react';
import { PageBlueprint } from '@backstage/frontend-plugin-api';
import { createScorecardRouteRef } from '../../routes';

export const myScorecardCreatePage = PageBlueprint.make({
  name: 'create',
  params: {
    path: '/my-scorecard/create',
    routeRef: createScorecardRouteRef,
    loader: () =>
      import('../../components/CreateScorecardPage/CreateScorecardPage').then(
        m => <m.CreateScorecardPage />,
      ),
  },
});
