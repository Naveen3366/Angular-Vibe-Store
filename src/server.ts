import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // Changed from App
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(App, config, context); // Changed from App

export default bootstrap;