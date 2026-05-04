import {
  createBackendPlugin,
  coreServices,
} from '@backstage/backend-plugin-api';
import { createRouter } from './service/router';
import { migrate } from './database/migration';

export const myScorecardPlugin = createBackendPlugin({
  pluginId: 'my-scorecard',
  register(env) {
    env.registerInit({
      deps: {
        database: coreServices.database,
        httpRouter: coreServices.httpRouter,
        httpAuth: coreServices.httpAuth,
        logger: coreServices.logger,
        permissions: coreServices.permissions,
      },
      async init({ database, httpRouter, httpAuth, logger, permissions }) {
        await migrate(database);

        httpRouter.use(
          await createRouter({ httpAuth, logger, permissions, database }),
        );

        httpRouter.addAuthPolicy({
          path: '/health',
          allow: 'unauthenticated',
        });
      },
    });
  },
});
