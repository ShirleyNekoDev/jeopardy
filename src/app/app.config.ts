import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withAutoCleanupInjectors, withComponentInputBinding, withHashLocation } from '@angular/router';

import { ROUTES } from './app.routes';

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideRouter(ROUTES, withHashLocation(), withComponentInputBinding(), withAutoCleanupInjectors()),
	],
};
