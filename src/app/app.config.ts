import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS
} from '@angular/common/http';

import { routes } from './app.routes';

import {
  MsalService,
  MsalGuard,
  MsalInterceptor,
  MSAL_INSTANCE,
  MSAL_GUARD_CONFIG,
  MSAL_INTERCEPTOR_CONFIG,
  MsalBroadcastService
} from '@azure/msal-angular';

import {
  PublicClientApplication,
  InteractionType
} from '@azure/msal-browser';

import { msalConfig } from './core/auth/auth.config';
import { AuthService } from './core/services/auth.service';


// ✅ MSAL instance factory
export function MSALInstanceFactory() {
  return new PublicClientApplication(msalConfig);
}

// ✅ Initialize MSAL before app starts
export function initializeAuth(auth: AuthService) {
  return async () => {
    await auth.initMsalIfNeeded();
  };
}

export const appConfig: ApplicationConfig = {
  providers: [

    // 🌍 Router
    provideRouter(routes),
    // 🌐 HttpClient + DI interceptors
    provideHttpClient(withInterceptorsFromDi()),

    // 🔐 MSAL instance
    { provide: MSAL_INSTANCE, useFactory: MSALInstanceFactory },

    // 🔐 MSAL interceptor config
    {
      provide: MSAL_INTERCEPTOR_CONFIG,
      useValue: {
        interactionType: InteractionType.Redirect,
        protectedResourceMap: new Map([
          [
            'https://localhost:8001',
            ['api://a2bca0f8-93f9-4f0a-b7ec-99252369a4ea/access_as_user']
          ]
        ])
      }
    },
     {
      provide: MSAL_INTERCEPTOR_CONFIG,
      useValue: {
        interactionType: InteractionType.Redirect,
        protectedResourceMap: new Map([
          [
            'https://localhost:8001',
            ['api://a2bca0f8-93f9-4f0a-b7ec-99252369a4ea/access_as_user']
          ]
        ])
      }
    },

    // 🔐 Register interceptor
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MsalInterceptor,
      multi: true
    },

    // 🔐 Services
    MsalService,
    AuthService,
    MsalGuard,
    MsalBroadcastService,    

     {
      provide: MSAL_GUARD_CONFIG,
      useValue: {
        interactionType: InteractionType.Redirect,
        authRequest: {
          scopes: ['api://a2bca0f8-93f9-4f0a-b7ec-99252369a4ea/access_as_user']
        }
      }
    },

    // 🚀 APP INITIALIZER (MSAL init)
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      deps: [AuthService],
      multi: true
    }
  ]
};
