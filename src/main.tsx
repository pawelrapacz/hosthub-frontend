import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router';
import App from '@/App'
import ErrorBoundary from '@/Pages/ErrorBoundary';

const router = createBrowserRouter([
  {
    path: '/',
    ErrorBoundary: ErrorBoundary,
    children: [
      {
        index: true,
        Component: App
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
