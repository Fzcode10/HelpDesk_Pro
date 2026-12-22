# Reusable UI Components — Tracker

All components in this folder are strictly presentational and receive data/callbacks via TypeScript props. No API calls, auth checks, or business logic live here.

## Checklist

- [x] `Button` (`Button.tsx`) — variants, sizes, loading state, icons
- [x] `Input` (`Input.tsx`) — label, helperText, error, left/right icons, accessible IDs
- [x] `Select` (`Select.tsx`) — typed options, placeholder, error state
- [x] `Textarea` (`Textarea.tsx`) — label, helperText, error state
- [x] `Checkbox` (`Checkbox.tsx`) — label, description, error state
- [x] `Radio` & `RadioGroup` (`Radio.tsx`) — vertical/horizontal layout
- [x] `Modal` (`Modal.tsx`) — keyboard Escape close, backdrop close, sizes, footer slot
- [x] `ConfirmationDialog` (`ConfirmationDialog.tsx`) — danger/warning/info variants
- [x] `DataTable` (`DataTable.tsx`) — sorting, selection, loading/empty/error states, footer slot
- [x] `Pagination` (`Pagination.tsx`) — ellipsis windowing, summary text
- [x] `SearchBar` (`SearchBar.tsx`) — clear button, Enter submit callback
- [x] `FilterDropdown` (`FilterDropdown.tsx`) — single & multi-select, badge count, clear action
- [x] `StatusBadge` (`StatusBadge.tsx`) — TicketStatus, SlaStatus, and generic tones
- [x] `PriorityBadge` (`PriorityBadge.tsx`) — low, medium, high, urgent with icons
- [x] `StatisticsCard` (`StatisticsCard.tsx`) — KPI value, trend indicator, accent icon
- [x] `PageHeader` (`PageHeader.tsx`) — breadcrumbs, badge, description, actions slot
- [x] `DropdownMenu` (`DropdownMenu.tsx`) — accessible menu, dividers, danger items, header slot
- [x] `Tabs` (`Tabs.tsx`) — underline and pills variants, optional counts
- [x] `LoadingState` (`LoadingState.tsx`) — sm/md/lg sizes, fullHeight option
- [x] `EmptyState` (`EmptyState.tsx`) — custom icon, optional action button
- [x] `ErrorState` (`ErrorState.tsx`) — alert role, optional retry callback
- [x] Barrel export (`index.ts`)

## Integration Notes

- Import components from `src/components/ui`.
- Keep all server state, validation rules, and mutation handlers in parent page containers or custom hooks.
- Pass `loading`, `error`, and `onRetry` props directly from your API query layer (e.g., TanStack Query or custom `fetch`/Axios hooks) into `DataTable` and page containers.

