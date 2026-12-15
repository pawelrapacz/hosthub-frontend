import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router';
import AuthProvider from '@/Context/AuthProvider';
import App from '@/App'
import ErrorBoundary from '@/Pages/ErrorBoundary';
import Properties from '@/Pages/Properties';
import Reservations from '@/Pages/Reservations';
import PropertyDetails from './Pages/PropertyDetails';
import PropertiesCMS from './Pages/cms/PropertiesCMS';
import Login from '@/Pages/Login';
import Logout from '@/Pages/Logout';
import Register from '@/Pages/Register';
// import RequireAuth from './Components/RequireAuth';

const router = createBrowserRouter([
  {
    ErrorBoundary: ErrorBoundary,
    Component: Outlet,
    children: [
      {
        index: true,
        Component: App
      },
      {
        // Component: RequireAuth,
        children: [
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
            path: '/cms/properties',
            Component: PropertiesCMS,
          },
          {
            path: '/reservations',
            Component: Reservations,
          }
        ]
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/logout',
        Component: Logout
      },
      {
        path: '/register',
        Component: Register
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
