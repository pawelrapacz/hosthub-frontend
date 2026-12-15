import Home from '@/Pages/Home';
import Properties from '@/Pages/Properties';
import PropertyDetails from '@/Pages/PropertyDetails';
import type { RouteObject } from 'react-router';
 
const publicRoutes: RouteObject[] = [
  {
    index: true,
    Component: Home
  },
  {
    path: 'properties',
    Component: Properties,
    children: [
      {
        path: ':id',
        Component: PropertyDetails
      }
    ]
  }
];

export default publicRoutes;
