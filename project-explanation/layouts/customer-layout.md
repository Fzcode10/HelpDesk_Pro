# Customer Layout

## Purpose

The customer layout is the shared portal shell for customers to create and follow support requests, find knowledge content, and view their profile. It must contain presentation/navigation only; ticket workflows and account/business rules are supplied later through typed props and callbacks.

## Current implementation

**Partially Completed.** `Frontend/src/layouts/CustomerLayout.tsx` composes the shared `Sidebar` and `Header`, supplies customer navigation, holds mobile-drawer visibility in local React state, and renders `children` inside a responsive-width main area. `Frontend/src/components/layout/Sidebar.tsx` and `Frontend/src/components/layout/Header.tsx` provide shared chrome.

The shell is not mounted by any route in `Frontend/src/App.tsx`. It does not provide customer pages by itself. Its default navigation links are intents, not evidence that those destination pages exist.

## Component hierarchy

```text
CustomerLayout
├── Sidebar ("Customer Portal")
│   ├── Brand / portal label
│   ├── Support navigation
│   └── Resources navigation
├── Header
│   ├── Mobile navigation toggle
│   ├── Optional page title
│   ├── Optional notification control
│   └── Customer profile dropdown
└── Main content area
    └── Current routed page (children)
```

Existing shell files: `Frontend/src/layouts/CustomerLayout.tsx`, `Frontend/src/components/layout/Sidebar.tsx`, and `Frontend/src/components/layout/Header.tsx`.

## Sidebar navigation

The current default entries in `CustomerLayout.tsx` are Dashboard (`/customer/dashboard`), Create Ticket (`/customer/tickets/new`), My Tickets (`/customer/tickets`), Help Center (`/customer/help-center`), and My Profile (`/customer/profile`). The `Sidebar` renders grouped links through React Router `NavLink`, provides active styling, and closes the mobile drawer after a link click.

Future work: add or otherwise expose Ticket Details and Knowledge Article Details through the appropriate page-level links. Confirm every destination has a route before calling the navigation complete.

## Header structure and controls

- **Profile dropdown — Partially Completed:** `Header` displays supplied identity/avatar data and conditionally adds “My Profile” and “Sign out” menu items when callbacks are provided. The customer layout passes profile and logout callbacks through; neither callback contains default business behavior.
- **Notification control — Partially Completed:** the shared `Header` displays the notification button/badge only when `onNotificationClick` is passed. The customer layout accepts and forwards this callback; no notification data source or workflow is implemented.
- **Header — Existing:** optional title and mobile-menu callback, as well as shared user summary props.

## Main content area

`CustomerLayout` renders `children` in a responsive padded main region and constrains content width with Tailwind classes. Page-specific content, data, and states must be supplied by the routed page; none of the required customer service pages currently mounts this shell.

## Responsive behavior

The current shared sidebar is fixed on large screens and rendered as a mobile drawer with overlay and close controls on smaller screens. Layout padding uses responsive utility classes. **Browser verification is still required** for keyboard operation, viewport breakpoints, and page-specific overflow.

## Required customer pages

| Page | Current status |
| --- | --- |
| Login | Partially Completed — `Frontend/src/pages/login.tsx`; not mounted in this layout |
| Registration | Partially Completed — `Frontend/src/pages/signup.tsx`; not mounted in this layout |
| Customer Dashboard | Not Started |
| Create Ticket | Not Started |
| My Tickets | Not Started |
| Ticket Details | Not Started |
| Help Center | Not Started |
| Knowledge Article Details | Not Started |
| Customer Profile | Not Started |

## Component responsibilities

| Component | Responsibility |
| --- | --- |
| `CustomerLayout` | Compose shell, provide default navigation, manage only mobile drawer visibility, forward supplied header callbacks |
| `Sidebar` | Render grouped portal navigation and mobile/desktop navigation presentation |
| `Header` | Render title, optional notification action, supplied customer identity, and callback-based profile menu |
| Customer page | Render page-specific presentation and expose actions as typed callbacks; no backend/service logic |

## Suggested callback props

The existing `CustomerLayoutProps` already offers `onNotificationClick`, `onProfileClick`, and `onLogoutClick`; it also accepts optional `user`, `unreadNotifications`, `pageTitle`, and replacement `navSections`.

Future page-level callback suggestions:

```ts
interface CustomerTicketActions {
  onCreateTicket?: (draft: TicketDraft) => void;
  onOpenTicket?: (ticketId: string) => void;
  onReply?: (ticketId: string, message: string) => void;
  onOpenArticle?: (articleId: string) => void;
  onProfileSave?: (profile: CustomerProfileDraft) => void;
}
```

These are interface suggestions only, not existing types or implemented business behavior. They should use the project’s actual page models when implemented.

## Completion checklist

- [x] Shared customer shell with sidebar, header, content area, and mobile drawer exists.
- [x] Customer navigation entries are declared in the layout.
- [ ] Mount the layout under customer route definitions.
- [ ] Implement and route all nine required customer pages.
- [ ] Replace auth/API/token side effects with presentation callbacks for this frontend-only scope.
- [ ] Verify profile/notification controls and page navigation.
- [ ] Browser-test responsive behavior and accessibility.
