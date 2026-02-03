import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Changed from App

bootstrapApplication(App, appConfig) // Changed from App
  .catch((err) => console.error(err));