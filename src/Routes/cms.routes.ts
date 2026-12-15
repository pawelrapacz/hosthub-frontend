import PropertiesCMS from '@/Pages/cms/PropertiesCMS';
import type { RouteObject } from 'react-router';

const cmsRoutes: RouteObject[] = [
  {
    path: 'properties',
    Component: PropertiesCMS
  }
];

export default cmsRoutes;