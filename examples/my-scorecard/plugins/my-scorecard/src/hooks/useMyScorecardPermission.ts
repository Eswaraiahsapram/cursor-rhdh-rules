import { usePermission } from '@backstage/plugin-permission-react';
import { myScorecardReadPermission } from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';

export const useMyScorecardReadPermission = () => {
  const result = usePermission({ permission: myScorecardReadPermission });
  return { loading: result.loading, allowed: result.allowed };
};
