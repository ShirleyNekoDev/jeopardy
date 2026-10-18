import { JeopardyApp } from './app/app';
import { appConfig } from './app/app.config';
import { bootstrapApplication } from '@angular/platform-browser';

bootstrapApplication(JeopardyApp, appConfig).catch((err) => console.error(err));
