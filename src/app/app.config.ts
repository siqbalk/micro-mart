import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import {
  provideHttpClient,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS
} from '@angular/common/http';

import { routes } from './app.routes';

import {
  MSAL_INSTANCE,
  MSAL_INTERCEPTOR_CONFIG,
  MsalService,
  MsalGuard,
  MsalInterceptor
} from '@azure/msal-angular';

import {
  PublicClientApplication,
  InteractionType
} from '@azure/msal-browser';

import { msalConfig } from './core/auth/auth.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // ✅ Use DI bridge for class-based interceptors
    provideHttpClient(withInterceptorsFromDi()),

    // ✅ Register MSAL interceptor in DI
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MsalInterceptor,
      multi: true
    },

    // ✅ MSAL instance
    {
      provide: MSAL_INSTANCE,
      useFactory: () => new PublicClientApplication(msalConfig)
    },

    // ✅ MSAL interceptor configuration
    {
      provide: MSAL_INTERCEPTOR_CONFIG,
      useValue: {
        interactionType: InteractionType.Redirect,
        protectedResourceMap: new Map([
          [
            'https://localhost:5000',
            ['api://micromart-gateway/access_as_user']
          ]
        ])
      }
    },

    MsalService,
    MsalGuard
  ]
};
