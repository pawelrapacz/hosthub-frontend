import RequireAuth from '@/Components/RequireAuth';
import PropertiesCMS from '@/Pages/cms/PropertiesCMS';
import type { RouteObject } from 'react-router';

const cmsRoutes: RouteObject = {
  Component: RequireAuth,
  path: 'cms',
  children: [
    {
      path: 'properties',
      Component: PropertiesCMS
    }
  ]
}
;

export default cmsRoutes;