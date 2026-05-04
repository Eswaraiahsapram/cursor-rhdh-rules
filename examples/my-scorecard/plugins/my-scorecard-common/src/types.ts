export interface Scorecard {
  id: string;
  name: string;
  description: string;
  location: string;
  thresholds: string;
  plugin: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ScorecardCreateRequest {
  name: string;
  description: string;
  location: string;
  thresholds: string;
  plugin: string;
  enabled?: boolean;
}

export interface ScorecardUpdateRequest {
  name?: string;
  description?: string;
  location?: string;
  thresholds?: string;
  plugin?: string;
  enabled?: boolean;
}

export interface ScorecardListResponse {
  items: Scorecard[];
  totalCount: number;
}
