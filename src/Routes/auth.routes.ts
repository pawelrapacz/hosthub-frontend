import Login from '@/Pages/Login';
import Logout from '@/Pages/Logout';
import Register from '@/Pages/Register';
import type { RouteObject } from 'react-router';

const authRoutes: RouteObject[] = [
  {
    path: 'login',
    Component: Login
  },
  {
    path: 'logout',
    Component: Logout
  },
  {
    path: 'register',
    Component: Register
  }
];

export default authRoutes;
