import { Navigate } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout';
import { Dashboard } from '../pages/admin/Dashboard';
import { UnavailablePage } from '../pages/UnavailablePage';
import { ProtectedRoute } from './ProtectedRoute';

export const adminRoutes: RouteObject[] = [
  {
    path: '/admin',
    element: <ProtectedRoute allowedRoles={['admin']} />,
    children: [
      {
        element: <AdminLayout />,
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
