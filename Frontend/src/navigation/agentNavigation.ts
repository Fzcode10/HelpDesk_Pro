import {
  BarChart3,
  Bell,
  BookOpen,
  Clock,
  Inbox,
  LayoutDashboard,
  Users,
  UsersRound,
} from 'lucide-react';
import type { NavSection } from '../types';

export const agentNavigation: NavSection[] = [
  {
    title: 'Workspace',
    items: [
      {
        id: 'dashboard',
        label: 'Agent Dashboard',
        to: '/agent/dashboard',
        icon: LayoutDashboard,
        end: true,
      },
      {
        id: 'inbox',
        label: 'Ticket Inbox',
        to: '/agent/tickets',
        icon: Inbox,
      },
      {
        id: 'sla-monitoring',
        label: 'SLA Monitoring',
        to: '/agent/sla',
        icon: Clock,
      },
      {
        id: 'notifications',
        label: 'Notifications',
        to: '/agent/notifications',
        icon: Bell,
      },
    ],
  },
  {
    title: 'Directory & Knowledge',
    items: [
      {
        id: 'customers',
        label: 'Customer Directory',
        to: '/agent/customers',
        icon: Users,
      },
      {
        id: 'teams',
        label: 'Teams & Agents',
        to: '/agent/teams',
        icon: UsersRound,
      },
      {
        id: 'knowledge-base',
        label: 'Knowledge Base',
        to: '/agent/knowledge-base',
        icon: BookOpen,
      },
      {
        id: 'reports',
        label: 'Reports & Analytics',
        to: '/agent/reports',
        icon: BarChart3,
      },
    ],
  },
];
