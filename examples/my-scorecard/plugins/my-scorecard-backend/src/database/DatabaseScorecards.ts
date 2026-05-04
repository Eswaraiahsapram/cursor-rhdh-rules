import type { Knex } from 'knex';
import type {
  Scorecard,
  ScorecardCreateRequest,
  ScorecardUpdateRequest,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';

interface ScorecardRow {
  id: string;
  name: string;
  description: string;
  location: string;
  thresholds: string;
  plugin: string;
  enabled: number | boolean;
  created_at: string;
  updated_at: string;
}

function rowToScorecard(row: ScorecardRow): Scorecard {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    location: row.location,
    thresholds: row.thresholds,
    plugin: row.plugin,
    enabled: Boolean(row.enabled),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class DatabaseScorecards {
  private readonly tableName = 'scorecards';

  constructor(private readonly dbClient: Knex) {}

  async getAll(): Promise<Scorecard[]> {
    const rows = await this.dbClient<ScorecardRow>(this.tableName)
      .select('*')
      .orderBy('name', 'asc');
    return rows.map(rowToScorecard);
  }

  async getById(id: string): Promise<Scorecard | undefined> {
    const row = await this.dbClient<ScorecardRow>(this.tableName)
      .where({ id })
      .first();
    return row ? rowToScorecard(row) : undefined;
  }

  async create(id: string, request: ScorecardCreateRequest): Promise<void> {
    const now = new Date().toISOString();
    await this.dbClient<ScorecardRow>(this.tableName).insert({
      id,
      name: request.name,
      description: request.description,
      location: request.location,
      thresholds: request.thresholds,
      plugin: request.plugin,
      enabled: request.enabled !== false ? 1 : 0,
      created_at: now,
      updated_at: now,
    } as any);
  }

  async update(id: string, request: ScorecardUpdateRequest): Promise<void> {
    const updates: Partial<ScorecardRow> = {
      updated_at: new Date().toISOString(),
    };
    if (request.name !== undefined) updates.name = request.name;
    if (request.description !== undefined)
      updates.description = request.description;
    if (request.location !== undefined) updates.location = request.location;
    if (request.thresholds !== undefined)
      updates.thresholds = request.thresholds;
    if (request.plugin !== undefined) updates.plugin = request.plugin;
    if (request.enabled !== undefined)
      updates.enabled = request.enabled ? 1 : 0;

    await this.dbClient<ScorecardRow>(this.tableName)
      .where({ id })
      .update(updates as any);
  }

  async delete(id: string): Promise<void> {
    await this.dbClient<ScorecardRow>(this.tableName).where({ id }).delete();
  }
}
