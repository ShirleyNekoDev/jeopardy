import { bootstrapApplication } from '@angular/platform-browser';

import { JeopardyApp } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(JeopardyApp, appConfig).catch((err) => console.error(err));
