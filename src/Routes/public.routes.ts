import Layout from '@/Components/Layout';
import RequireAuth from '@/Components/RequireAuth';
import Account from '@/Pages/Account';
import Home from '@/Pages/Home';
import OfferDetails from '@/Pages/OfferDetails';
import Offers from '@/Pages/Offers';
import ReservationDetails from '@/Pages/ReservationDetails';
import Reservations from '@/Pages/Reservations';
import type { RouteObject } from 'react-router';
 
const publicRoutes: RouteObject = {
  Component: Layout,
  children: [
    {
      index: true,
      Component: Home
    },
    {
      path: 'offers',
      children: [
        {
          index: true,
          Component: Offers,
        },
        {
          path: ':id',
          Component: OfferDetails
        }
      ]
    },
    {
      Component: RequireAuth,
      children: [
        {
          path: '/reservations',
          children: [
            {
              index: true,
              Component: Reservations,
            },
            {
              path: ':id',
              Component: ReservationDetails
            }
          ]
        },
        {
          path: '/account',
          Component: Account
        }
      ]
    }
  ]
};

export default publicRoutes;
