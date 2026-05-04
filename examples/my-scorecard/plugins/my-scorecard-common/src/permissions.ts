import { createPermission } from '@backstage/plugin-permission-common';

export const myScorecardReadPermission = createPermission({
  name: 'my-scorecard.scorecards.read',
  attributes: { action: 'read' },
});

export const myScorecardCreatePermission = createPermission({
  name: 'my-scorecard.scorecards.create',
  attributes: { action: 'create' },
});

export const myScorecardUpdatePermission = createPermission({
  name: 'my-scorecard.scorecards.update',
  attributes: { action: 'update' },
});

export const myScorecardDeletePermission = createPermission({
  name: 'my-scorecard.scorecards.delete',
  attributes: { action: 'delete' },
});

export const myScorecardPermissions = [
  myScorecardReadPermission,
  myScorecardCreatePermission,
  myScorecardUpdatePermission,
  myScorecardDeletePermission,
];
