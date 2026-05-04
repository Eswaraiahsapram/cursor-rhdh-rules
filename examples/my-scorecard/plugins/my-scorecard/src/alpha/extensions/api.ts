import {
  ApiBlueprint,
  createApiFactory,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/frontend-plugin-api';
import { myScorecardApiRef } from '../../api/types';
import { MyScorecardApiClient } from '../../api/MyScorecardApiClient';

export const myScorecardApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams(
      createApiFactory({
        api: myScorecardApiRef,
        deps: { fetchApi: fetchApiRef, discoveryApi: discoveryApiRef },
        factory: ({ fetchApi, discoveryApi }) =>
          new MyScorecardApiClient({ fetchApi, discoveryApi }),
      }),
    ),
});
