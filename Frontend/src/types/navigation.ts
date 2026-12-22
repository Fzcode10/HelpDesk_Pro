import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: number | string;
  section?: string;
  end?: boolean;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

