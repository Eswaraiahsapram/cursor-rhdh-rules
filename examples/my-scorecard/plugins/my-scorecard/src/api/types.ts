import { createApiRef } from '@backstage/core-plugin-api';
import type {
  Scorecard,
  ScorecardCreateRequest,
  ScorecardUpdateRequest,
  ScorecardListResponse,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';

export interface MyScorecardApi {
  getScorecards(): Promise<ScorecardListResponse>;
  getScorecardById(id: string): Promise<Scorecard>;
  createScorecard(data: ScorecardCreateRequest): Promise<Scorecard>;
  updateScorecard(id: string, data: ScorecardUpdateRequest): Promise<Scorecard>;
  deleteScorecard(id: string): Promise<void>;
}

export const myScorecardApiRef = createApiRef<MyScorecardApi>({
  id: 'plugin.my-scorecard',
});
