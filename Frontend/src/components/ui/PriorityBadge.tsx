import type { LucideIcon } from 'lucide-react';
import {
  AlertOctagon,
  ArrowDown,
  ArrowUp,
  Minus,
} from 'lucide-react';
import type { TicketPriority } from '../../types';
import { cn } from '../../utils/cn';

const priorityConfig: Record<
  TicketPriority,
  { label: string; className: string; icon: LucideIcon }
> = {
  low: {
    label: 'Low',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: ArrowDown,
  },
  medium: {
    label: 'Medium',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: Minus,
  },
  high: {
    label: 'High',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: ArrowUp,
  },
  urgent: {
    label: 'Urgent',
    className: 'bg-red-50 text-red-700 border-red-200',
    icon: AlertOctagon,
  },
};

export interface PriorityBadgeProps {
  priority: TicketPriority;
  label?: string;
  showIcon?: boolean;
  className?: string;
}

export function PriorityBadge({
  priority,
  label,
  showIcon = true,
  className,
}: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap',
        config.className,
        className
      )}
    >
      {showIcon && <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {label ?? config.label}
    </span>
  );
}

