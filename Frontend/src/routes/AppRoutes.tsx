import { Navigate, useRoutes } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { Login } from '../pages/login';
import { Signup } from '../pages/signup';
import { adminRoutes } from './AdminRoutes';
import { agentRoutes } from './AgentRoutes';
import { customerRoutes } from './CustomerRoutes';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  ...customerRoutes,
  ...adminRoutes,
  ...agentRoutes,
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
];

export function AppRoutes() {
  return useRoutes(routes);
}
