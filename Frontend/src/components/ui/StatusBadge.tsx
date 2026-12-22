import type { GenericBadgeTone, SlaStatus, TicketStatus } from '../../types';
import { cn } from '../../utils/cn';

const ticketStatusConfig: Record<
  TicketStatus,
  { label: string; className: string; dotClassName: string }
> = {
  open: {
    label: 'Open',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClassName: 'bg-blue-500',
  },
  in_progress: {
    label: 'In Progress',
    className: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dotClassName: 'bg-indigo-500',
  },
  pending_customer: {
    label: 'Pending Customer',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClassName: 'bg-amber-500',
  },
  on_hold: {
    label: 'On Hold',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    dotClassName: 'bg-slate-400',
  },
  resolved: {
    label: 'Resolved',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClassName: 'bg-emerald-500',
  },
  closed: {
    label: 'Closed',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    dotClassName: 'bg-slate-400',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-red-50 text-red-700 border-red-200',
    dotClassName: 'bg-red-500',
  },
};

const slaStatusConfig: Record<
  SlaStatus,
  { label: string; className: string; dotClassName: string }
> = {
  on_track: {
    label: 'On Track',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClassName: 'bg-emerald-500',
  },
  at_risk: {
    label: 'At Risk',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClassName: 'bg-amber-500',
  },
  breached: {
    label: 'Breached',
    className: 'bg-red-50 text-red-700 border-red-200',
    dotClassName: 'bg-red-500',
  },
  met: {
    label: 'SLA Met',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClassName: 'bg-blue-500',
  },
  paused: {
    label: 'Paused',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    dotClassName: 'bg-slate-400',
  },
};

const toneConfig: Record<
  GenericBadgeTone,
  { className: string; dotClassName: string }
> = {
  neutral: {
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    dotClassName: 'bg-slate-400',
  },
  info: {
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClassName: 'bg-blue-500',
  },
  success: {
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClassName: 'bg-emerald-500',
  },
  warning: {
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClassName: 'bg-amber-500',
  },
  danger: {
    className: 'bg-red-50 text-red-700 border-red-200',
    dotClassName: 'bg-red-500',
  },
  brand: {
    className: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dotClassName: 'bg-indigo-500',
  },
};

export interface StatusBadgeProps {
  status?: TicketStatus | SlaStatus;
  label?: string;
  tone?: GenericBadgeTone;
  showDot?: boolean;
  className?: string;
}

export function StatusBadge({
  status,
  label,
  tone = 'neutral',
  showDot = true,
  className,
}: StatusBadgeProps) {
  let displayLabel = label ?? '';
  let styleClass = toneConfig[tone].className;
  let dotClass = toneConfig[tone].dotClassName;

  if (status && status in ticketStatusConfig) {
    const config = ticketStatusConfig[status as TicketStatus];
    displayLabel = label ?? config.label;
    styleClass = config.className;
    dotClass = config.dotClassName;
  } else if (status && status in slaStatusConfig) {
    const config = slaStatusConfig[status as SlaStatus];
    displayLabel = label ?? config.label;
    styleClass = config.className;
    dotClass = config.dotClassName;
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        styleClass,
        className
      )}
    >
      {showDot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full shrink-0', dotClass)}
          aria-hidden="true"
        />
      )}
      {displayLabel}
    </span>
  );
}

