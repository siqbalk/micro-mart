import { authGuard } from './core/auth/auth.guard';

export const routes = [
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/shell.component')
        .then(m => m.ShellComponent),

    children: [
      {
        path: 'products',
        canActivate: [authGuard],
        loadChildren: () =>
          import('./features/products/routes')
            .then(m => m.PRODUCT_ROUTES)
      }
    ]
  }
];
