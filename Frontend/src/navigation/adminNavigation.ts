import {
  BellRing,
  BookOpenCheck,
  Clock,
  LayoutDashboard,
  Plug,
  ScrollText,
  Settings,
  ShieldCheck,
  Sliders,
  Users,
  UsersRound,
  Workflow,
} from 'lucide-react';
import type { NavSection } from '../types';

export const adminNavigation: NavSection[] = [
  {
    title: 'Overview',
    items: [
      {
        id: 'dashboard',
        label: 'Admin Dashboard',
        to: '/admin/dashboard',
        icon: LayoutDashboard,
        end: true,
      },
    ],
  },
  {
    title: 'Identity & Access',
    items: [
      {
        id: 'users',
        label: 'User Management',
        to: '/admin/users',
        icon: Users,
      },
      {
        id: 'roles',
        label: 'Role Management',
        to: '/admin/roles',
        icon: ShieldCheck,
      },
      {
        id: 'teams',
        label: 'Team Configuration',
        to: '/admin/teams',
        icon: UsersRound,
      },
    ],
  },
  {
    title: 'Operations',
    items: [
      {
        id: 'ticket-config',
        label: 'Ticket Configuration',
        to: '/admin/tickets/config',
        icon: Sliders,
      },
      {
        id: 'sla-config',
        label: 'SLA Configuration',
        to: '/admin/sla',
        icon: Clock,
      },
      {
        id: 'workflows',
        label: 'Workflow & Automation',
        to: '/admin/workflows',
        icon: Workflow,
      },
      {
        id: 'knowledge-base',
        label: 'Knowledge Base Admin',
        to: '/admin/knowledge-base',
        icon: BookOpenCheck,
      },
    ],
  },
  {
    title: 'System',
    items: [
      {
        id: 'notifications',
        label: 'Notification Config',
        to: '/admin/notifications',
        icon: BellRing,
      },
      {
        id: 'integrations',
        label: 'Integrations',
        to: '/admin/integrations',
        icon: Plug,
      },
      {
        id: 'settings',
        label: 'System Settings',
        to: '/admin/settings',
        icon: Settings,
      },
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        to: '/admin/audit-logs',
        icon: ScrollText,
      },
    ],
  },
];
