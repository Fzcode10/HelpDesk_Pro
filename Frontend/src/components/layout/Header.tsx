import type { ReactNode } from 'react';
import { Bell, ChevronDown, LogOut, Menu, Settings, User } from 'lucide-react';
import type { UserSummary } from '../../types';
import { cn } from '../../utils/cn';
import { DropdownMenu } from '../ui/DropdownMenu';
import type { DropdownMenuItem } from '../ui/DropdownMenu';

export interface HeaderProps {
  title?: string;
  user?: UserSummary;
  unreadNotifications?: number;
  onMenuToggle: () => void;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogoutClick?: () => void;
  leftContent?: ReactNode;
  rightContent?: ReactNode;
  extraProfileMenuItems?: DropdownMenuItem[];
  className?: string;
}

function getInitials(name?: string): string {
  if (!name) return 'U';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Header({
  title,
  user,
  unreadNotifications = 0,
  onMenuToggle,
  onNotificationClick,
  onProfileClick,
  onSettingsClick,
  onLogoutClick,
  leftContent,
  rightContent,
  extraProfileMenuItems = [],
  className,
}: HeaderProps) {
  const profileItems: DropdownMenuItem[] = [
    ...(onProfileClick
      ? [
          {
            id: 'profile',
            label: 'My Profile',
            icon: <User className="h-4 w-4" />,
            onClick: onProfileClick,
          },
        ]
      : []),
    ...(onSettingsClick
      ? [
          {
            id: 'settings',
            label: 'Settings',
            icon: <Settings className="h-4 w-4" />,
            onClick: onSettingsClick,
          },
        ]
      : []),
    ...extraProfileMenuItems,
    ...(onLogoutClick
      ? [
          {
            id: 'logout',
            label: 'Sign out',
            icon: <LogOut className="h-4 w-4" />,
            onClick: onLogoutClick,
            danger: true,
            dividerBefore: true,
          },
        ]
      : []),
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6',
        className
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        {title && (
          <span className="truncate text-sm font-semibold text-slate-900">
            {title}
          </span>
        )}
        {leftContent}
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {rightContent}

        {onNotificationClick && (
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label={
              unreadNotifications > 0
                ? `Notifications (${unreadNotifications} unread)`
                : 'Notifications'
            }
            className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadNotifications > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold leading-none text-white">
                {unreadNotifications > 99 ? '99+' : unreadNotifications}
              </span>
            )}
          </button>
        )}

        <DropdownMenu
          align="right"
          header={
            user ? (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user.fullName}
                </p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
            ) : undefined
          }
          items={profileItems}
          trigger={
            <div className="flex items-center gap-2.5 rounded-lg p-1.5 pr-2 transition-colors hover:bg-slate-100">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.fullName}
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                  {getInitials(user?.fullName)}
                </div>
              )}
              <div className="hidden text-left sm:block">
                <p className="max-w-[120px] truncate text-sm font-medium leading-tight text-slate-900">
                  {user?.fullName ?? 'Account'}
                </p>
                {user?.jobTitle && (
                  <p className="max-w-[120px] truncate text-xs leading-tight text-slate-500">
                    {user.jobTitle}
                  </p>
                )}
              </div>
              <ChevronDown
                className="hidden h-4 w-4 text-slate-400 sm:block"
                aria-hidden="true"
              />
            </div>
          }
        />
      </div>
    </header>
  );
}

