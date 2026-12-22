import type { ReactNode } from 'react';
import { useState } from 'react';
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
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import type { NavSection, UserSummary } from '../types';

export interface AdminLayoutProps {
  children: ReactNode;
  user?: UserSummary;
  unreadNotifications?: number;
  pageTitle?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogoutClick?: () => void;
  navSections?: NavSection[];
}

const defaultAdminNavSections: NavSection[] = [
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

export function AdminLayout({
  children,
  user,
  unreadNotifications = 0,
  pageTitle,
  onNotificationClick,
  onProfileClick,
  onSettingsClick,
  onLogoutClick,
  navSections = defaultAdminNavSections,
}: AdminLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        portalLabel="Admin Console"
        sections={navSections}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <Header
          title={pageTitle}
          user={user}
          unreadNotifications={unreadNotifications}
          onMenuToggle={() => setIsMobileSidebarOpen(true)}
          onNotificationClick={onNotificationClick}
          onProfileClick={onProfileClick}
          onSettingsClick={onSettingsClick}
          onLogoutClick={onLogoutClick}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

