import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Headphones, X } from 'lucide-react';
import type { NavSection } from '../../types';
import { cn } from '../../utils/cn';

export interface SidebarProps {
  brandLabel?: string;
  portalLabel?: string;
  sections: NavSection[];
  isMobileOpen: boolean;
  onMobileClose: () => void;
  footer?: ReactNode;
  className?: string;
  onItemClick?: (tab: string) => void;
}

export function Sidebar({
  brandLabel = 'HelpDesk Pro',
  portalLabel,
  sections,
  isMobileOpen,
  onMobileClose,
  footer,
  className,
  onItemClick,
}: SidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-900 text-slate-300">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {brandLabel}
            </p>
            {portalLabel && (
              <p className="truncate text-[11px] font-medium text-slate-400">
                {portalLabel}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onMobileClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation sections */}
      <nav
        aria-label={portalLabel ? `${portalLabel} navigation` : 'Main navigation'}
        className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
      >
        {sections.map((section, sectionIndex) => (
          <div key={section.title ?? `section-${sectionIndex}`}>
            {section.title && (
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {section.title}
              </p>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => {
                        onItemClick?.(item.id);
                        onMobileClose();
                      }}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        )
                      }
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Optional footer slot */}
      {footer && (
        <div className="shrink-0 border-t border-slate-800 p-4">{footer}</div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={cn('hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-64 lg:flex-col', className)}>
        {sidebarContent}
      </aside>

      {/* Mobile drawer overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60"
            aria-hidden="true"
            onClick={onMobileClose}
          />
          <aside className="relative z-10 flex w-64 max-w-[80vw] flex-col">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

