import { createRouteRef } from '@backstage/core-plugin-api';

export const rootRouteRef = createRouteRef({
  id: 'my-scorecard',
});

export const createScorecardRouteRef = createRouteRef({
  id: 'my-scorecard-create',
});
