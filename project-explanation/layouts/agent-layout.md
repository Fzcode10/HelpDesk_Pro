# Agent Layout

## Purpose

The agent layout is the shared workspace for support agents and managers to review ticket queues, work with customer information, and view operational content. It is a presentation shell; assignment, SLA, workflow, and other business rules are not implemented here.

## Current implementation

**Partially Completed.** `Frontend/src/layouts/AgentLayout.tsx` composes the shared `Sidebar` and `Header`, defines grouped agent navigation, manages mobile drawer visibility locally, and renders an availability dropdown. The dropdown displays Online/Away/Busy/Offline and calls `onAvailabilityChange`; it does not persist availability or execute business logic.

No agent page is currently routed through this shell. The navigation declarations in `AgentLayout.tsx` do not mean the destinations exist.

## Component hierarchy

```text
AgentLayout
├── Sidebar ("Agent Workspace")
│   ├── Workspace navigation
│   └── Directory & Knowledge navigation
├── Header
│   ├── Mobile navigation toggle
│   ├── Optional page title
│   ├── Availability dropdown
│   ├── Optional notification control
│   └── Agent profile dropdown
└── Main content area
    └── Current routed page (children)
```

Existing shell files: `Frontend/src/layouts/AgentLayout.tsx`, `Frontend/src/components/layout/Sidebar.tsx`, and `Frontend/src/components/layout/Header.tsx`.

## Agent sidebar

The current default sidebar links in `AgentLayout.tsx` include Agent Dashboard (`/agent/dashboard`), Ticket Inbox (`/agent/tickets`), SLA Monitoring (`/agent/sla`), Notifications (`/agent/notifications`), Customer Directory (`/agent/customers`), Teams & Agents (`/agent/teams`), Knowledge Base (`/agent/knowledge-base`), and Reports & Analytics (`/agent/reports`).

Ticket Details and Conversation and Customer Details are page requirements but do not have distinct default navigation entries. They may be reachable from list/detail interactions once implemented. Every entry still needs an actual route and page.

## Header structure and controls

- **Availability indicator — Partially Completed:** the shell places a status menu in the header’s `rightContent`. The displayed initial value defaults to `online`; menu choices call `onAvailabilityChange`. No persistence or availability business rule is included.
- **Notification control — Partially Completed:** `Header` conditionally renders the notification icon and unread count when an `onNotificationClick` callback is passed.
- **Agent profile dropdown — Partially Completed:** shared `Header` renders supplied user summary and callback-driven profile/settings/logout choices. The layout forwards the optional callbacks; no session or navigation behavior is supplied by default.
- **Page title/mobile navigation — Existing:** shared header title and mobile-menu toggle.

## Main content area

`AgentLayout` renders page `children` in a responsive padded container. Queue data, conversation content, customer data, reporting, and page states are not implemented in this shell.

## Responsive behavior

The shared `Sidebar` supplies a large-screen fixed rail and smaller-screen drawer/overlay. The layout uses responsive content padding. Actual breakpoint, keyboard, and page-level density behavior has not been browser-verified.

## Required agent pages

| Page | Current status |
| --- | --- |
| Agent Dashboard | Not Started |
| Ticket Inbox | Not Started |
| Ticket Details and Conversation | Not Started |
| Customer Directory | Not Started |
| Customer Details | Not Started |
| Teams and Agents | Not Started |
| Knowledge Base Management | Not Started |
| SLA Monitoring | Not Started |
| Notifications | Not Started |
| Reports and Analytics | Not Started |

## Component responsibilities

| Component | Responsibility |
| --- | --- |
| `AgentLayout` | Compose portal chrome, expose navigation and availability presentation, manage mobile drawer state |
| `Sidebar` | Render agent sections and route links, including mobile behavior |
| `Header` | Render supplied user identity, title, notification/profile controls, and availability slot |
| Agent page | Render a specific workspace view and call typed callbacks; avoid assignment/SLA/workflow logic |

## Suggested callback props

Existing `AgentLayoutProps` include `availability`, `onAvailabilityChange`, `onNotificationClick`, `onProfileClick`, `onSettingsClick`, `onLogoutClick`, and `navSections`. User and notification counts are supplied through optional props.

Future page-level callback suggestions:

```ts
interface AgentTicketActions {
  onOpenTicket?: (ticketId: string) => void;
  onReply?: (ticketId: string, message: string) => void;
  onChangeTicketStatus?: (ticketId: string, status: TicketStatus) => void;
  onOpenCustomer?: (customerId: string) => void;
  onOpenArticle?: (articleId: string) => void;
}
```

These are interface suggestions only. Assignment decisions, SLA computations, authorization, and workflow behavior must not be hidden in these presentation components.

## Completion checklist

- [x] Agent shell, grouped sidebar, mobile drawer, and availability selector exist.
- [ ] Mount the shell under agent route definitions.
- [ ] Implement and route all ten required agent pages.
- [ ] Ensure availability, notifications, and page actions are callback-driven only.
- [ ] Verify every navigation destination and relevant detail-page entry point.
- [ ] Browser-test responsive behavior and accessibility.
