import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router';
import App from '@/App'
import ErrorBoundary from '@/Pages/ErrorBoundary';
import Properties from '@/Pages/Properties';
import Reservations from '@/Pages/Reservations';
import PropertyDetails from './Pages/PropertyDetails';

const router = createBrowserRouter([
  {
    path: '/',
    ErrorBoundary: ErrorBoundary,
    children: [
      {
        index: true,
        Component: App
      },
      {
        path: '/properties',
        children: [
          {
            index: true,
            Component: Properties
          },
          {
            path: ':id',
            Component: PropertyDetails
          }
        ]
      },
      {
        path: '/reservations',
        Component: Reservations,
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
