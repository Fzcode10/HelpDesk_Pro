# 03 — Next-Steps Checklist

Only checked items below were verified in the current repository. Unchecked items are remaining frontend work.

## 1. Project foundation

- [x] React, TypeScript, Vite, Tailwind CSS, React Router, and Lucide React are declared/configured in `Frontend/package.json`, `Frontend/vite.config.ts`, and `Frontend/src/main.tsx`.
- [x] Shared Tailwind theme/base styles exist in `Frontend/src/index.css`.
- [x] The production build passes with `npm run build` from `Frontend/`.
- [ ] Align the draft login/signup hooks with the frontend-only boundary; do not add real API/auth/token behavior.
- [ ] Provide a working ESLint flat configuration or an explicitly supported lint setup; `npm run lint` currently cannot start.
- [ ] Decide whether and how to add a frontend test runner, then add focused tests for implemented behavior.

## 2. Shared component development

- [x] The 21 existing UI component modules (including `RadioGroup`, exported from `Radio.tsx`) are implemented/exported under `Frontend/src/components/ui/`.
- [x] Shared `Header` and `Sidebar` components are implemented under `Frontend/src/components/layout/`.
- [ ] Verify keyboard, screen-reader, and responsive behavior of shared controls; fix issues found.
- [ ] Add or adjust shared presentation components only when required by a concrete page.

## 3. Customer layout

- [x] A customer shell with shared header/sidebar and a mobile drawer exists in `Frontend/src/layouts/CustomerLayout.tsx`.
- [ ] Mount the layout in a customer route subtree.
- [ ] Connect the customer profile and notification controls through typed presentation callbacks.
- [ ] Verify mobile/tablet/desktop behavior in a browser.

## 4. Agent layout

- [x] An agent shell with navigation and availability selector exists in `Frontend/src/layouts/AgentLayout.tsx`.
- [ ] Mount the layout in an agent route subtree.
- [ ] Keep availability as a presentation value/callback until a separately scoped integration is approved.
- [ ] Verify the workspace shell and narrow-screen navigation in a browser.

## 5. Admin layout

- [x] An admin shell with grouped navigation exists in `Frontend/src/layouts/AdminLayout.tsx`.
- [ ] Mount the layout in an admin route subtree.
- [ ] Connect profile/notification/settings affordances through typed callbacks.
- [ ] Verify the administration shell at mobile, tablet, and desktop widths.

## 6. Routing integration

- [x] `BrowserRouter` and routes for `/`, `/login`, and `/signup` exist in `Frontend/src/main.tsx` and `Frontend/src/App.tsx`.
- [ ] Define routes for all required customer, agent, and admin pages.
- [ ] Nest each portal's pages beneath its correct layout.
- [ ] Add an intentional not-found route and verify all navigation destinations.

## 7. Customer pages

- [x] Login form view exists in `Frontend/src/pages/login.tsx` (the current hook integration is not frontend-only compliant).
- [x] Registration form view exists in `Frontend/src/pages/signup.tsx` (the current hook integration is not frontend-only compliant).
- [ ] Make login and registration UI callback-driven and remove credential/response logging and auth/token side effects.
- [ ] Build Customer Dashboard.
- [ ] Build Create Ticket.
- [ ] Build My Tickets.
- [ ] Build Ticket Details.
- [ ] Build Help Center.
- [ ] Build Knowledge Article Details.
- [ ] Build Customer Profile.

## 8. Agent pages

- [ ] Build Agent Dashboard.
- [ ] Build Ticket Inbox.
- [ ] Build Ticket Details and Conversation.
- [ ] Build Customer Directory.
- [ ] Build Customer Details.
- [ ] Build Teams and Agents.
- [ ] Build Knowledge Base Management.
- [ ] Build SLA Monitoring as a presentation view only; do not calculate SLA rules.
- [ ] Build Notifications.
- [ ] Build Reports and Analytics as presentation views; do not implement backend metrics calculations.

## 9. Admin pages

- [ ] Build Admin Dashboard.
- [ ] Build User Management.
- [ ] Build Role Management as UI only; do not enforce permissions.
- [ ] Build Team Configuration.
- [ ] Build Ticket Configuration.
- [ ] Build SLA Configuration as UI only; do not implement SLA calculations.
- [ ] Build Workflow and Automation as UI only; do not execute workflows.
- [ ] Build Knowledge Base Administration.
- [ ] Build Notification Configuration.
- [ ] Build Integration Management presentation.
- [ ] Build System Settings.
- [ ] Build Audit Logs presentation.

## 10. Responsive design

- [x] Shared layout shell has desktop and mobile sidebar styling in `Frontend/src/components/layout/Sidebar.tsx`.
- [ ] Test every page at representative mobile, tablet, and desktop viewport sizes.
- [ ] Fix overflow, dense tables, forms, dialogs, and navigation issues found in page-level testing.

## 11. Accessibility

- [ ] Audit semantic landmarks, form labels, accessible names, focus order, focus visibility, and keyboard behavior across all routes.
- [ ] Verify dialogs and dropdowns with keyboard and assistive technology; address incomplete focus management where found.
- [ ] Ensure announcements, contrast, and non-color status cues are adequate for each page.

## 12. Final UI testing

- [x] Production TypeScript/Vite build passes.
- [ ] Restore a working lint command and pass it.
- [ ] Run focused component/page tests once a test harness exists.
- [ ] Perform route-by-route visual and responsive checks.
- [ ] Confirm frontend interactions use supplied props/callbacks and do not invoke backend or authentication behavior.
- [ ] Re-run the production build and record the exact final validation results.
