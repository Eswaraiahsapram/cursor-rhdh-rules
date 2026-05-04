import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(name =>
  name.startsWith('v5-') ? name : `v5-${name}`,
);

export {
  myScorecardPlugin,
  MyScorecardPage,
  CreateScorecardPage,
} from './plugin';
export { myScorecardApiRef } from './api/types';
export type { MyScorecardApi } from './api/types';
