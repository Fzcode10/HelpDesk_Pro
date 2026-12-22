import type { ReactNode } from 'react';
import { useState } from 'react';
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
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { DropdownMenu } from '../components/ui/DropdownMenu';
import type { DropdownMenuItem } from '../components/ui/DropdownMenu';
import type { AgentAvailabilityStatus, NavSection, UserSummary } from '../types';
import { cn } from '../utils/cn';

export interface AgentLayoutProps {
  children: ReactNode;
  user?: UserSummary;
  availability?: AgentAvailabilityStatus;
  onAvailabilityChange?: (status: AgentAvailabilityStatus) => void;
  unreadNotifications?: number;
  pageTitle?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogoutClick?: () => void;
  navSections?: NavSection[];
}

const defaultAgentNavSections: NavSection[] = [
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

const availabilityConfig: Record<
  AgentAvailabilityStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  online: {
    label: 'Online',
    dotClass: 'bg-emerald-500',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  away: {
    label: 'Away',
    dotClass: 'bg-amber-500',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-700',
  },
  busy: {
    label: 'Busy',
    dotClass: 'bg-red-500',
    badgeClass: 'border-red-200 bg-red-50 text-red-700',
  },
  offline: {
    label: 'Offline',
    dotClass: 'bg-slate-400',
    badgeClass: 'border-slate-200 bg-slate-100 text-slate-600',
  },
};

export function AgentLayout({
  children,
  user,
  availability = 'online',
  onAvailabilityChange,
  unreadNotifications = 0,
  pageTitle,
  onNotificationClick,
  onProfileClick,
  onSettingsClick,
  onLogoutClick,
  navSections = defaultAgentNavSections,
}: AgentLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const currentStatus = availabilityConfig[availability];

  const availabilityMenuItems: DropdownMenuItem[] = (
    ['online', 'away', 'busy', 'offline'] as AgentAvailabilityStatus[]
  ).map((status) => ({
    id: status,
    label: availabilityConfig[status].label,
    icon: (
      <span
        className={cn(
          'inline-block h-2.5 w-2.5 rounded-full',
          availabilityConfig[status].dotClass
        )}
      />
    ),
    onClick: () => onAvailabilityChange?.(status),
  }));

  const availabilityControl = (
    <DropdownMenu
      align="right"
      items={availabilityMenuItems}
      trigger={
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors hover:opacity-90',
            currentStatus.badgeClass
          )}
        >
          <span
            className={cn('h-2 w-2 rounded-full', currentStatus.dotClass)}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{currentStatus.label}</span>
        </span>
      }
    />
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        portalLabel="Agent Workspace"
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
          rightContent={availabilityControl}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

