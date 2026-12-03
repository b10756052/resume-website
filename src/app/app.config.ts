import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideAppRouter } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    ...provideAppRouter(),
    provideClientHydration(),
  ],
};
