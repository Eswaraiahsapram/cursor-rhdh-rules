import { createApp } from '@backstage/frontend-defaults';
import { rhdhThemeModule } from '@red-hat-developer-hub/backstage-plugin-theme/alpha';
import myScorecardPlugin, {
  myScorecardTranslationsModule,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard/alpha';
import { signInModule } from './modules/signIn';

const app = createApp({
  features: [
    rhdhThemeModule,
    myScorecardPlugin,
    myScorecardTranslationsModule,
    signInModule,
  ],
});

export default app.createRoot();
