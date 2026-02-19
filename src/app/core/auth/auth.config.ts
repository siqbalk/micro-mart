import { Configuration, LogLevel } from '@azure/msal-browser';

export const msalConfig: Configuration = {
  auth: {
    clientId: '59aa1625-6abe-4fa9-b6b6-176de62f055c',
    authority: 'https://login.microsoftonline.com/a26c39b8-51cd-49fd-a159-8cf9b18802a2',
    redirectUri: 'http://localhost:4200'
  },
  cache: {
    cacheLocation: 'localStorage'
  },
  system: {
    loggerOptions: {
      logLevel: LogLevel.Info
    }
  }
};

export const loginRequest = {
  scopes: ['api://micromart-gateway/access_as_user']
};
