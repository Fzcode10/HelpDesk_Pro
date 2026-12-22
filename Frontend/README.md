# HelpDesk Pro — Frontend Development Tracker

Enterprise Helpdesk & Customer Support Management System frontend built with **React**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**.

> **Scope rule:** UI components and layouts only. No backend API calls, auth/JWT logic, permission enforcement, SLA calculations, or business validation are implemented in components.

## Phase Roadmap

### Phase 1: Foundation (Current)
- [x] Install `react-router-dom`, `lucide-react`, `tailwindcss`, `@tailwindcss/vite`
- [x] Configure design system (`src/index.css`, `index.html`)
- [x] Define shared TypeScript interfaces (`src/types/`)
- [x] Build 21+ reusable UI components (`src/components/ui/`)
- [x] Build `Sidebar` & `Header` (`src/components/layout/`)
- [x] Build `CustomerLayout`, `AgentLayout`, `AdminLayout` (`src/layouts/`)
- [x] Add development tracker READMEs

### Phase 2: Customer Portal (Next)
- [ ] Login
- [ ] Registration
- [ ] Customer Dashboard
- [ ] Create Ticket
- [ ] My Tickets
- [ ] Ticket Details
- [ ] Help Center
- [ ] Knowledge Article Details
- [ ] Customer Profile

### Phase 3: Agent Workspace
- [ ] Agent Dashboard
- [ ] Ticket Inbox
- [ ] Ticket Details and Conversation
- [ ] Customer Directory
- [ ] Customer Details
- [ ] Teams and Agents
- [ ] Knowledge Base Management
- [ ] SLA Monitoring
- [ ] Notifications
- [ ] Reports and Analytics

### Phase 4: Administration Console
- [ ] Admin Dashboard
- [ ] User Management
- [ ] Role Management
- [ ] Team Configuration
- [ ] Ticket Configuration
- [ ] SLA Configuration
- [ ] Workflow and Automation
- [ ] Knowledge Base Administration
- [ ] Notification Configuration
- [ ] Integration Management
- [ ] System Settings
- [ ] Audit Logs

## Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # TypeScript check + production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```
