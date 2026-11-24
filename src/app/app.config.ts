import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideSignalFormsConfig({
      classes: {
        // bordure rouge de Bootstrap : seulement si le champ a été touché ou modifié
        'is-invalid': ({ state }) => state().invalid() && (state().touched() || state().dirty()),
      },
    }),
  ],
};
