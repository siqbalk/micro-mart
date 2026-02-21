import { Configuration } from '@azure/msal-browser';

export const msalConfig: Configuration = {
  auth: {
    clientId: '59aa1625-6abe-4fa9-b6b6-176de62f055c',   // SPA app registration
    authority: 'https://login.microsoftonline.com/a26c39b8-51cd-49fd-a159-8cf9b18802a2',
    redirectUri: 'http://localhost:4200'
  },
  cache: {
    cacheLocation: 'localStorage',
  }
};

// Optional login request config
export const loginRequest = {
  scopes: ['api://a2bca0f8-93f9-4f0a-b7ec-99252369a4ea/access_as_user']
};
  