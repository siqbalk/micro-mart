export const PRODUCT_ROUTES = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/product-list.component')
        .then(m => m.ProductListComponent)
  }
];
