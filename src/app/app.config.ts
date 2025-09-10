// FILE (APP.CONFIG.TS) - Arquivo de configurações do app, com providers de animação, http e default.
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    // NOTE - Registro de listeners globais de erro e aplicação zoneless (default angular 20).
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    // NOTE - Faz as rotas funcionarem através do app.routes, também ativa animação para a navegação entre rotas.
    provideRouter(routes, withViewTransitions()),
    // NOTE - Permite usar injeção de HttpClient* na aplicação.
    //* LINK cmts#HTTPCLIENT
    provideHttpClient()
  ]
};
