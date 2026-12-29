# Admin Layout

## Purpose

The admin layout is the separate administration console for presenting configuration and system-monitoring screens. It must not enforce permissions or implement backend configuration, workflow, or validation logic.

## Current implementation

**Partially Completed.** `Frontend/src/layouts/AdminLayout.tsx` composes the shared `Sidebar` and `Header`, supplies grouped administration navigation, manages mobile drawer visibility locally, and renders child content. It accepts optional user, notification, profile, settings, and logout presentation props.

No admin page is currently routed through this shell. Sidebar labels and route strings do not establish that configuration pages exist.

## Component hierarchy

```text
AdminLayout
├── Sidebar ("Admin Console")
│   ├── Overview
│   ├── Identity & Access
│   ├── Operations
│   └── System
├── Header
│   ├── Mobile navigation toggle
│   ├── Optional page title
│   ├── Optional notification control
│   └── Administrator profile dropdown
└── Main content area
    └── Current routed page (children)
```

Existing shell files: `Frontend/src/layouts/AdminLayout.tsx`, `Frontend/src/components/layout/Sidebar.tsx`, and `Frontend/src/components/layout/Header.tsx`.

## Administration sidebar

The current default navigation in `AdminLayout.tsx` declares Admin Dashboard (`/admin/dashboard`), User Management (`/admin/users`), Role Management (`/admin/roles`), Team Configuration (`/admin/teams`), Ticket Configuration (`/admin/tickets/config`), SLA Configuration (`/admin/sla`), Workflow & Automation (`/admin/workflows`), Knowledge Base Admin (`/admin/knowledge-base`), Notification Config (`/admin/notifications`), Integrations (`/admin/integrations`), System Settings (`/admin/settings`), and Audit Logs (`/admin/audit-logs`).

These strings are not routes in `Frontend/src/App.tsx` today, and no corresponding admin page components were found.

## Header structure and administrator profile

- **Administrator profile — Partially Completed:** `Header` renders the supplied user name/email/avatar and a dropdown. Profile, settings, and sign-out menu entries are included only when their callbacks are passed.
- **Notification control — Partially Completed:** the shared notification button/badge appears only when `onNotificationClick` is provided.
- **Header and responsive menu — Existing:** optional page title and mobile sidebar toggle.

No administrator identity, permissions, session, or settings logic is implemented in the layout.

## Main content area

The layout renders `children` inside a responsive padded and width-constrained `<main>`. Each administration page must provide its own presentation, state, and callback contracts. Configuration persistence and validation are outside this frontend task.

## Responsive behavior

`Sidebar` provides a fixed large-screen rail and a mobile drawer with overlay; the admin layout applies responsive content padding. Real browser testing across breakpoints, keyboard flows, and dense configuration tables is still required.

## Required admin pages

| Page | Current status |
| --- | --- |
| Admin Dashboard | Not Started |
| User Management | Not Started |
| Role Management | Not Started |
| Team Configuration | Not Started |
| Ticket Configuration | Not Started |
| SLA Configuration | Not Started |
| Workflow and Automation | Not Started |
| Knowledge Base Administration | Not Started |
| Notification Configuration | Not Started |
| Integration Management | Not Started |
| System Settings | Not Started |
| Audit Logs | Not Started |

## Component responsibilities

| Component | Responsibility |
| --- | --- |
| `AdminLayout` | Compose admin portal chrome and default grouped navigation; manage mobile drawer visibility |
| `Sidebar` | Present navigation sections and active route state |
| `Header` | Present supplied administrator identity, notification affordance, profile menu, and page title |
| Admin page | Render configuration/monitoring presentation and emit callback events; do not enforce permissions or persist server-side settings |

## Suggested callback props

Existing `AdminLayoutProps` provide `onNotificationClick`, `onProfileClick`, `onSettingsClick`, `onLogoutClick`, optional user/notification props, and customizable navigation sections.

Future page-level callback suggestions:

```ts
interface AdminConfigurationActions<TDraft> {
  onCreate?: (draft: TDraft) => void;
  onUpdate?: (id: string, draft: TDraft) => void;
  onDelete?: (id: string) => void;
  onOpenDetails?: (id: string) => void;
}
```

This is a presentation-contract suggestion, not an existing type. Permission validation, backend business validation, persistence, integration execution, and workflow behavior are explicitly excluded.

## Completion checklist

- [x] Admin shell, grouped navigation, and responsive sidebar behavior exist.
- [ ] Mount the shell beneath admin route definitions.
- [ ] Implement and route all twelve required admin pages.
- [ ] Wire profile, notification, and page actions through typed callbacks.
- [ ] Verify every declared admin navigation destination.
- [ ] Browser-test responsive behavior, accessibility, and dense admin UI.
