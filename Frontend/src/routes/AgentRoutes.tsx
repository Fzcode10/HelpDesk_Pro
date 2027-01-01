import { Navigate } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { AgentLayout } from '../layouts/AgentLayout';
import { Dashboard } from '../pages/agent/Dashboard';
import { UnavailablePage } from '../pages/UnavailablePage';
import { ProtectedRoute } from './ProtectedRoute';

export const agentRoutes: RouteObject[] = [
  {
    path: '/agent',
    element: <ProtectedRoute allowedRoles={['agent']} />,
    children: [
      {
        element: <AgentLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            path: 'dashboard',
            element: <Dashboard />,
          },
          {
            path: '*',
            element: <UnavailablePage />,
          },
        ],
      },
    ],
  },
];
