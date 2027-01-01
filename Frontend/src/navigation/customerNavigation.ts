import {
  BookOpen,
  LayoutDashboard,
  PlusCircle,
  Ticket,
  UserCircle,
} from 'lucide-react';
import type { NavSection } from '../types';

export const customerNavigation: NavSection[] = [
  {
    title: 'Support',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        to: '/customer/dashboard',
        icon: LayoutDashboard,
        end: true,
      },
      {
        id: 'create-ticket',
        label: 'Create Ticket',
        to: '/customer/tickets/new',
        icon: PlusCircle,
      },
      {
        id: 'my-tickets',
        label: 'My Tickets',
        to: '/customer/tickets',
        icon: Ticket,
      },
    ],
  },
  {
    title: 'Resources',
    items: [
      {
        id: 'help-center',
        label: 'Help Center',
        to: '/customer/help-center',
        icon: BookOpen,
      },
      {
        id: 'profile',
        label: 'My Profile',
        to: '/customer/profile',
        icon: UserCircle,
      },
    ],
  },
];
