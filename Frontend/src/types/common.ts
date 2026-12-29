export type SortDirection = 'asc' | 'desc';

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
  description?: string;
  disabled?: boolean;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface AsyncViewState {
  loading?: boolean;
  error?: string | null;
}

export interface UserSummary {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  jobTitle?: string;
}

export type UserRole = 'customer' | 'agent' | 'manager' | 'admin';

export type AgentAvailabilityStatus = 'online' | 'away' | 'busy' | 'offline';

export interface NotificationSummary {
  unreadCount: number;
}

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface tokenType {
  token: string
}