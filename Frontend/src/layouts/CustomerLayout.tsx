import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  PlusCircle,
  Ticket,
  UserCircle,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import type { NavSection, UserSummary } from '../types';

export interface CustomerLayoutProps {
  children: ReactNode;
  user?: UserSummary;
  unreadNotifications?: number;
  pageTitle?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onLogoutClick?: () => void;
  navSections?: NavSection[];
  onItemClick?: (tab: string) => void;
}

const defaultCustomerNavSections: NavSection[] = [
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

export function CustomerLayout({
  children,
  user,
  unreadNotifications = 0,
  pageTitle,
  onNotificationClick,
  onProfileClick,
  onLogoutClick,
  navSections = defaultCustomerNavSections,
  onItemClick,
}: CustomerLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        portalLabel="Customer Portal"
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
          onLogoutClick={onLogoutClick}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

