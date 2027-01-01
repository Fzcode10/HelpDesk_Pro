import { Navigate } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { Dashboard } from '../pages/customer/Dashboard';
import { UnavailablePage } from '../pages/UnavailablePage';
import { ProtectedRoute } from './ProtectedRoute';

export const customerRoutes: RouteObject[] = [
  {
    path: '/customer',
    element: <ProtectedRoute allowedRoles={['customer']} />,
    children: [
      {
        element: <CustomerLayout />,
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
