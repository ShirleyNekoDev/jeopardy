import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { ROUTES } from './app.routes';
import { provideRouter, withHashLocation } from '@angular/router';

export const appConfig: ApplicationConfig = {
	providers: [provideBrowserGlobalErrorListeners(), provideRouter(ROUTES, withHashLocation())],
};
