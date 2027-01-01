import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
} from 'react-router-dom';
import type { NavSection, UserSummary } from '../types';
import { useLogout } from '../hooks/useLogout';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';

interface RoleLayoutProps {
  portalLabel: string;
  sections: NavSection[];
  notificationPath?: string;
  profilePath?: string;
  settingsPath?: string;
  rightContent?: ReactNode;
}

export function RoleLayout({
  portalLabel,
  sections,
  notificationPath,
  profilePath,
  settingsPath,
  rightContent,
}: RoleLayoutProps) {
  const user = useOutletContext<UserSummary>();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { logout } = useLogout();
  const pageTitle = sections
    .flatMap((section) => section.items)
    .find((item) => item.to === location.pathname)?.label;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        portalLabel={portalLabel}
        sections={sections}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <Header
          title={pageTitle}
          user={user}
          onMenuToggle={() => setIsMobileSidebarOpen(true)}
          onNotificationClick={
            notificationPath ? () => navigate(notificationPath) : undefined
          }
          onProfileClick={profilePath ? () => navigate(profilePath) : undefined}
          onSettingsClick={settingsPath ? () => navigate(settingsPath) : undefined}
          onLogoutClick={handleLogout}
          rightContent={rightContent}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet context={user} />
          </div>
        </main>
      </div>
    </div>
  );
}
