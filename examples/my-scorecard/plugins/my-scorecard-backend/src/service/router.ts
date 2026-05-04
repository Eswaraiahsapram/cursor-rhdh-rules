import Router from 'express-promise-router';
import express from 'express';
import { v4 as uuid } from 'uuid';
import { createPermissionIntegrationRouter } from '@backstage/plugin-permission-node';
import { AuthorizeResult } from '@backstage/plugin-permission-common';
import { NotAllowedError, NotFoundError, InputError } from '@backstage/errors';
import type {
  HttpAuthService,
  PermissionsService,
  LoggerService,
  DatabaseService,
} from '@backstage/backend-plugin-api';
import {
  myScorecardPermissions,
  myScorecardReadPermission,
  myScorecardCreatePermission,
  myScorecardUpdatePermission,
  myScorecardDeletePermission,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';
import { DatabaseScorecards } from '../database/DatabaseScorecards';

interface RouterOptions {
  httpAuth: HttpAuthService;
  permissions: PermissionsService;
  logger: LoggerService;
  database: DatabaseService;
}

async function authorize(
  req: express.Request,
  httpAuth: HttpAuthService,
  permissions: PermissionsService,
  permission: (typeof myScorecardPermissions)[number],
): Promise<void> {
  const credentials = await httpAuth.credentials(req, { allow: ['user'] });
  const decision = (
    await permissions.authorize([{ permission }], { credentials })
  )[0];
  if (decision.result === AuthorizeResult.DENY) {
    throw new NotAllowedError('Unauthorized');
  }
}

export async function createRouter(
  options: RouterOptions,
): Promise<express.Router> {
  const { httpAuth, permissions, logger, database } = options;
  const dbClient = await database.getClient();
  const db = new DatabaseScorecards(dbClient);

  const router = Router();
  router.use(express.json());

  const permissionIntegrationRouter = createPermissionIntegrationRouter({
    permissions: myScorecardPermissions,
  });
  router.use(permissionIntegrationRouter);

  router.get('/scorecards', async (req, res) => {
    await authorize(req, httpAuth, permissions, myScorecardReadPermission);
    const items = await db.getAll();
    logger.info(`Returning ${items.length} scorecards`);
    res.json({ items, totalCount: items.length });
  });

  router.get('/scorecards/:id', async (req, res) => {
    await authorize(req, httpAuth, permissions, myScorecardReadPermission);
    const scorecard = await db.getById(req.params.id);
    if (!scorecard) {
      throw new NotFoundError('Scorecard not found');
    }
    res.json(scorecard);
  });

  router.post('/scorecards', async (req, res) => {
    await authorize(req, httpAuth, permissions, myScorecardCreatePermission);
    const { name, description, location, thresholds, plugin, enabled } =
      req.body;
    if (!name) {
      throw new InputError('Name is required');
    }
    const id = uuid();
    await db.create(id, {
      name,
      description: description ?? '',
      location: location ?? 'Components',
      thresholds: thresholds ?? '',
      plugin: plugin ?? '',
      enabled,
    });
    const created = await db.getById(id);
    res.status(201).json(created);
  });

  router.put('/scorecards/:id', async (req, res) => {
    await authorize(req, httpAuth, permissions, myScorecardUpdatePermission);
    const existing = await db.getById(req.params.id);
    if (!existing) {
      throw new NotFoundError('Scorecard not found');
    }
    await db.update(req.params.id, req.body);
    const updated = await db.getById(req.params.id);
    res.json(updated);
  });

  router.delete('/scorecards/:id', async (req, res) => {
    await authorize(req, httpAuth, permissions, myScorecardDeletePermission);
    const existing = await db.getById(req.params.id);
    if (!existing) {
      throw new NotFoundError('Scorecard not found');
    }
    await db.delete(req.params.id);
    res.status(204).end();
  });

  router.get('/health', (_, res) => {
    res.json({ status: 'ok' });
  });

  return router;
}
