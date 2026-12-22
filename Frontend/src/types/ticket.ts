export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'pending_customer'
  | 'on_hold'
  | 'resolved'
  | 'closed'
  | 'cancelled';

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export type SlaStatus = 'on_track' | 'at_risk' | 'breached' | 'met' | 'paused';

export type GenericBadgeTone =
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'brand';

export interface TicketListItem {
  id: string;
  ticketNumber: string;
  subject: string;
  customerName: string;
  customerEmail: string;
  assigneeName?: string;
  teamName?: string;
  categoryName?: string;
  status: TicketStatus;
  priority: TicketPriority;
  slaStatus?: SlaStatus;
  createdAt: string;
  updatedAt: string;
}

