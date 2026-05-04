import { resolvePackagePath } from '@backstage/backend-plugin-api';
import type { DatabaseService } from '@backstage/backend-plugin-api';
import type { Knex } from 'knex';

const migrationsDir = resolvePackagePath(
  '@red-hat-developer-hub/backstage-plugin-my-scorecard-backend',
  'migrations',
);

export async function migrate(databaseManager: DatabaseService) {
  const knex = await databaseManager.getClient();
  if (!databaseManager.migrations?.skip) {
    await knex.migrate.latest({ directory: migrationsDir });
  }
  await seedDummyData(knex);
}

async function seedDummyData(knex: Knex) {
  const existing = await knex('scorecards').count('* as cnt').first();
  if (existing && Number(existing.cnt) > 0) {
    return;
  }

  const now = new Date().toISOString();
  await knex('scorecards').insert([
    {
      id: 'sc-001',
      name: 'GitHub Issues Score',
      description: "Summarizes a repository's issue health",
      location: 'Components',
      thresholds: 'Low, Medium, High',
      plugin: 'GitHub',
      enabled: 1,
      created_at: now,
      updated_at: now,
    },
    {
      id: 'sc-002',
      name: 'Code Quality Score',
      description: "Assesses a codebase's overall quality",
      location: 'Components',
      thresholds: 'Poor, Good, Excellent',
      plugin: 'Jira',
      enabled: 0,
      created_at: now,
      updated_at: now,
    },
  ]);
}
