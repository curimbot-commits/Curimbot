import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { hideSplashWhenReady, openInstalledAppAtLogin } from './app/app-start';

openInstalledAppAtLogin();

const bootstrap = bootstrapApplication(App, appConfig);
hideSplashWhenReady(bootstrap);
bootstrap.catch((err) => console.error(err));
