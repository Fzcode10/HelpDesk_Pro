# HelpDesk Pro — Frontend Documentation

## Project introduction

HelpDesk Pro is planned as an enterprise helpdesk and customer-support management system with customer, support-agent/manager, and administrator experiences. The current repository contains a React application in `Frontend/`; this documentation describes its actual frontend implementation and the remaining UI work.

## Purpose

This folder is the requirements, implementation-status, and delivery guide for the frontend. It separates confirmed source-code evidence from planned work and preserves the frontend-only boundary: backend behavior is not represented as implemented.

## Documentation index

| File | Purpose |
| --- | --- |
| [01-project-requirements.md](./01-project-requirements.md) | Product scope, stack, architecture, layout, and quality requirements |
| [02-current-development-status.md](./02-current-development-status.md) | Source-backed inventory of the current implementation and gaps |
| [03-next-steps-checklist.md](./03-next-steps-checklist.md) | Actionable remaining-work checklist |
| [04-development-phases.md](./04-development-phases.md) | Sequenced phases, deliverables, dependencies, and progress |
| [05-documentation-maintenance-prompt.md](./05-documentation-maintenance-prompt.md) | Reusable prompt for updating these documents in future sessions |
| [layouts/customer-layout.md](./layouts/customer-layout.md) | Customer shell and page requirements |
| [layouts/agent-layout.md](./layouts/agent-layout.md) | Agent workspace shell and page requirements |
| [layouts/admin-layout.md](./layouts/admin-layout.md) | Administration shell and page requirements |

## How to use this documentation

1. Read the current status before planning or starting frontend work.
2. Use the requirements and relevant layout document while implementing a page or shared shell.
3. Select the next unchecked item from the checklist and honor its phase dependencies.
4. Use the maintenance prompt after implementation work to reconcile documentation with the latest source.

Paths in these documents are relative to the repository root unless stated otherwise. “Existing” means found in the inspected source; a navigation link, type, or component alone does not prove that a routed page or business workflow exists.

## Updating development progress

After each meaningful change, inspect the affected source and routes, then update the status, task checkboxes, phase tracking table, and relevant layout document together. Check a box only after its stated outcome is present and verified. Keep backend and authentication integrations explicitly unimplemented or unverified, and record the date and any validation limitations in the current-status document.

**Inspection snapshot:** 2026-12-29. The application build passed; the lint command did not run successfully because the current ESLint setup has no flat config. See [02-current-development-status.md](./02-current-development-status.md).
