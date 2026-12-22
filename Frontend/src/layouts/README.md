# Application Layouts — Tracker

Responsive enterprise layouts for the three HelpDesk Pro portals. Each layout uses shared `Sidebar` and `Header` components from `src/components/layout/`.

## Checklist

- [x] `Sidebar` (`src/components/layout/Sidebar.tsx`) — responsive desktop rail + mobile drawer
- [x] `Header` (`src/components/layout/Header.tsx`) — mobile menu toggle, notifications badge, profile dropdown
- [x] `CustomerLayout` (`CustomerLayout.tsx`) — Customer Portal navigation & shell
- [x] `AgentLayout` (`AgentLayout.tsx`) — Agent Workspace shell with availability indicator dropdown
- [x] `AdminLayout` (`AdminLayout.tsx`) — Administration Console shell with grouped navigation
- [x] Barrel export (`index.ts`)

## Callbacks to Implement (Backend Integration)

| Layout | Callback | Purpose |
| --- | --- | --- |
| All | `onNotificationClick` | Navigate to notifications page or open notification popover |
| All | `onProfileClick` | Navigate to current user's profile page |
| All | `onLogoutClick` | Clear auth tokens/session and redirect to `/login` |
| Agent, Admin | `onSettingsClick` | Navigate to settings page |
| Agent | `onAvailabilityChange(status)` | Persist agent availability (`online` / `away` / `busy` / `offline`) via API |

## Future Integration

- Wrap layouts in route guards (`ProtectedRoute` / role-based checks) in your router configuration once authentication is wired.
- Provide live `user` and `unreadNotifications` props from your auth/notification context or store.

