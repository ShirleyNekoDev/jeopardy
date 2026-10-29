import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { ROUTES } from './app.routes';
import { provideRouter, withComponentInputBinding, withHashLocation, withRouterResources } from '@angular/router';

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideHttpClient(),
		provideRouter(ROUTES, withHashLocation(), withComponentInputBinding(), withRouterResources()),
	],
};
