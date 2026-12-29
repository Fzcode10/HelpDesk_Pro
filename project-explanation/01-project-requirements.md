# 01 — Project Requirements

## Project overview

HelpDesk Pro is an enterprise helpdesk and customer-support management system. The frontend is responsible for presenting the customer portal, agent workspace, and administration console. The current work is UI development; the backend is a separate future responsibility.

## User types

| User type | Intended experience |
| --- | --- |
| Customer | Submit and follow support requests; find help and manage a profile |
| Support Agent / Support Manager | Work ticket queues, assist customers, and view operational information |
| Administrator | Configure users, teams, ticketing, automation, and system settings |

The frontend may display role-specific experiences. Actual identity verification, role enforcement, or authorization decisions are not frontend responsibilities.

## Technology stack

| Area | Required technology |
| --- | --- |
| Frontend | React, TypeScript, Tailwind CSS, React Router, Lucide React |
| Component model | Reusable functional components with typed props and callbacks |
| Future backend (out of current scope) | ASP.NET Core Web API and SQL Server |

The repository currently uses Vite to serve and build the React application. See the source-backed stack and configuration details in [02-current-development-status.md](./02-current-development-status.md).

## Responsibility boundary

### Frontend responsibilities

- Build layouts, navigation, pages, reusable controls, and presentation states.
- Represent data with TypeScript types and pass user actions through typed callback props.
- Support responsive presentation and accessible interaction patterns.
- Use mock or explicitly supplied presentation data where a page needs sample content.
- Keep view state local to a component/page unless a separately approved frontend state requirement warrants shared state.

### Out of scope for the current frontend

Do not implement or describe as completed:

- API calls or backend service implementations.
- Database operations.
- Authentication, authorization, permission checks, or role enforcement.
- JWT/token creation, storage, parsing, or lifecycle management.
- Ticket assignment algorithms, SLA calculations, workflow execution, or backend business validation.

The current source contains draft API/token-related code in authentication hooks. That code is not a completed backend integration and does not change this boundary; see the status report for the specific paths and limitations.

## Design and reusable-component requirements

- Use a consistent, professional helpdesk interface with shared spacing, color, and typography conventions.
- Build each portal from reusable functional components rather than duplicating common controls.
- Keep shared UI presentational: accept typed values and callback props; do not embed backend behavior.
- Provide loading, empty, and error presentation where a page requires those states.
- Prefer existing shared controls when appropriate, and extend them only when the page needs a distinct, reusable behavior.
- Keep navigation labels and active states clear for the active portal.

## Required application layouts

| Layout | Purpose | Required shell elements |
| --- | --- | --- |
| Customer Layout | Gives customers a focused area for support requests, help content, and their profile. | Customer sidebar/navigation, header, customer profile dropdown, notification control, main content, responsive navigation |
| Agent Layout | Provides agents and support managers with a workspace for tickets, customer support, and operational views. | Agent sidebar, header, availability indicator, notification control, main content, responsive navigation |
| Admin Layout | Provides administrators with a separate area for system and support configuration. | Administration sidebar, header, administrator profile, main content, responsive navigation |

The requested page inventory follows. Pages should be implemented as frontend views and routed within the appropriate portal shell where applicable.

### Customer pages

1. Login
2. Registration
3. Customer Dashboard
4. Create Ticket
5. My Tickets
6. Ticket Details
7. Help Center
8. Knowledge Article Details
9. Customer Profile

### Agent pages

1. Agent Dashboard
2. Ticket Inbox
3. Ticket Details and Conversation
4. Customer Directory
5. Customer Details
6. Teams and Agents
7. Knowledge Base Management
8. SLA Monitoring
9. Notifications
10. Reports and Analytics

### Admin pages

1. Admin Dashboard
2. User Management
3. Role Management
4. Team Configuration
5. Ticket Configuration
6. SLA Configuration
7. Workflow and Automation
8. Knowledge Base Administration
9. Notification Configuration
10. Integration Management
11. System Settings
12. Audit Logs

## TypeScript and component architecture

- Use TypeScript for application components, props, navigation data, and presentation models.
- Define explicit prop interfaces and narrow unions where values have a known set of options.
- Keep view components composable and prefer callback props for interactions whose business behavior is not part of the frontend.
- Keep layout, shared UI, page, type, and utility concerns organized in clear folders.
- Use route definitions to make each implemented page reachable; sidebar links by themselves do not fulfill routing requirements.

## State management restrictions

- Use component/page-local state for transient presentation behavior (for example, opening a mobile navigation drawer or selecting a tab).
- Keep page inputs and view interactions controlled with typed values/callbacks.
- Do not add global authentication/session state, API caching, or backend-owned business state as part of the UI-only work.
- Avoid duplicating state that can be derived from supplied props.

## Responsive design

- Support narrow mobile, tablet, and desktop viewports for all layouts and pages.
- On small screens, provide usable navigation controls and ensure content does not require unintended horizontal scrolling.
- Adapt data-heavy pages, forms, dialogs, and navigation to available width.
- Verify responsive behavior in a browser at representative viewport sizes; responsive utility classes alone are not end-to-end verification.

## Code quality and accessibility

- Follow existing TypeScript, React, and Tailwind conventions and keep changes focused.
- Use semantic HTML, accessible names, labels, keyboard operation, visible focus, and appropriate status/error announcements.
- Avoid logging form credentials or sensitive response data.
- Run the available build, lint, and focused UI checks; report unavailable or failing checks rather than implying they passed.
- Do not add unrelated features, configuration, or backend implementation to a frontend task.

## Expected deliverables

- Three responsive portal layouts and all pages listed above.
- Reusable, typed presentation components and navigation.
- Routed page access, page-level empty/loading/error states where needed, and responsive UI.
- UI interactions wired through callback props rather than business or backend logic.
- Accessible, buildable frontend code and up-to-date documentation describing verified progress.
