# Application Layouts

The role layouts share the responsive `Header` and `Sidebar` through `RoleLayout`.
Each layout supplies its own navigation from `src/navigation/` and renders nested
pages with React Router's `Outlet`.

## Layouts

- `CustomerLayout` — Customer Portal and customer navigation
- `AdminLayout` — Admin Console and grouped administration navigation
- `AgentLayout` — Agent Workspace and the availability selector
- `ManagerLayout` — Manager shell; manager screens are not configured yet

`ProtectedRoute` resolves the current user through `GET /api/user`, using the
existing bearer token and the login email, and restricts each role route. Login
stores the token and email; logout removes both. The `BrowserRouter` remains in
`src/main.tsx`.

