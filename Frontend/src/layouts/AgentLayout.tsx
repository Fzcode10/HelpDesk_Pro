import { useState } from 'react';
import { DropdownMenu } from '../components/ui/DropdownMenu';
import type { DropdownMenuItem } from '../components/ui/DropdownMenu';
import type { AgentAvailabilityStatus } from '../types';
import { cn } from '../utils/cn';
import { agentNavigation } from '../navigation/agentNavigation';
import { RoleLayout } from './RoleLayout';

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

export function AgentLayout() {
  const [availability, setAvailability] =
    useState<AgentAvailabilityStatus>('online');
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
    onClick: () => setAvailability(status),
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
    <RoleLayout
      portalLabel="Agent Workspace"
      sections={agentNavigation}
      notificationPath="/agent/notifications"
      settingsPath="/agent/settings"
      rightContent={availabilityControl}
    />
  );
}
