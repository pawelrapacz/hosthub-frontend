import ErrorBoundary from '@/Pages/ErrorBoundary';
import { createBrowserRouter, Outlet } from 'react-router';
import authRoutes from './auth.routes';
import cmsRoutes from './cms.routes';
import publicRoutes from './public.routes';

const router = createBrowserRouter([
  {
    ErrorBoundary: ErrorBoundary,
    Component: Outlet,
    children: [
      ...publicRoutes,
      ...authRoutes,
      {
        path: 'cms',
        children: cmsRoutes
      }
    ]
  }
]);

export default router;