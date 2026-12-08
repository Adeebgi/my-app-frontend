import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
   {
    path: 'post/:slug',
    renderMode: RenderMode.Client
  },
  {
    path: 'tags/:tag',
    renderMode: RenderMode.Client
  },
  {
    path: 'categories/:category',
    renderMode: RenderMode.Client
  },
  {
    path: 'admin/post/:id',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
