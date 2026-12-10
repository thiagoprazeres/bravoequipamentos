import { ApplicationConfig } from '@angular/core';
import { provideRouter, TitleStrategy, withViewTransitions } from '@angular/router';
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration,
} from '@angular/platform-browser';

import { routes } from './app.routes';
import { SeoTitleStrategy } from './core/seo-title.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions()),
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
