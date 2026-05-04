import {
  createFrontendPlugin,
  createFrontendModule,
  NavItemBlueprint,
} from '@backstage/frontend-plugin-api';
import { TranslationBlueprint } from '@backstage/plugin-app-react';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { rootRouteRef, createScorecardRouteRef } from '../routes';
import { myScorecardApi } from './extensions/api';
import { myScorecardPage } from './extensions/page';
import { myScorecardCreatePage } from './extensions/createPage';
import { myScorecardTranslations } from '../translations';

const myScorecardNavItem = NavItemBlueprint.make({
  params: {
    routeRef: rootRouteRef,
    title: 'My Scorecard',
    icon: AssessmentIcon,
  },
});

export default createFrontendPlugin({
  pluginId: 'my-scorecard',
  extensions: [
    myScorecardApi,
    myScorecardPage,
    myScorecardCreatePage,
    myScorecardNavItem,
  ],
  routes: {
    root: rootRouteRef,
    create: createScorecardRouteRef,
  },
});

const myScorecardTranslation = TranslationBlueprint.make({
  params: { resource: myScorecardTranslations },
});

export const myScorecardTranslationsModule = createFrontendModule({
  pluginId: 'app',
  extensions: [myScorecardTranslation],
});

export { myScorecardTranslations };
