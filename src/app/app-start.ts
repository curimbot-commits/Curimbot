import { ApplicationRef } from '@angular/core';
import { NavigationEnd, NavigationError, Router } from '@angular/router';
import { filter, take } from 'rxjs/operators';

/** Tiempo mínimo visible, para que la animación no parpadee. */
const MIN_VISIBLE_MS = 1500;
/** Si algo falla o la red va muy lenta, la pantalla de carga no se queda puesta. */
const MAX_VISIBLE_MS = 12000;
const FADE_MS = 350;

/** La clase la pone index.html: solo en la app instalada, no en el navegador. */
const isInstalledApp = () => document.documentElement.classList.contains('installed-app');

/** La app instalada abre en el inicio de sesión; la web sigue abriendo en la página principal. */
export function openInstalledAppAtLogin(): void {
  if (isInstalledApp() && window.location.pathname === '/') {
    window.history.replaceState(null, '', '/login');
  }
}

/** Quita la pantalla de carga cuando la primera pantalla ya está lista. */
export function hideSplashWhenReady(bootstrap: Promise<ApplicationRef>): void {
  const splash = document.getElementById('splash');
  if (!splash) return;
  if (!isInstalledApp()) {
    splash.remove();
    return;
  }

  const hide = () => {
    splash.classList.add('splash-out');
    setTimeout(() => splash.remove(), FADE_MS);
  };
  const hideAfterMinimum = () => setTimeout(hide, Math.max(0, MIN_VISIBLE_MS - performance.now()));

  setTimeout(hide, MAX_VISIBLE_MS);
  bootstrap.then(
    (app) => {
      const router = app.injector.get(Router);
      if (router.navigated) {
        hideAfterMinimum();
        return;
      }
      router.events
        .pipe(filter((e) => e instanceof NavigationEnd || e instanceof NavigationError), take(1))
        .subscribe(hideAfterMinimum);
    },
    hide
  );
}
