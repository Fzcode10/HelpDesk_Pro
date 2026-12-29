# 05 — Documentation Maintenance Prompt

Copy and use the following prompt after a future frontend development session:

```text
Act as a senior frontend architect and technical documentation engineer for HelpDesk Pro.

Before editing documentation, inspect the latest repository working tree and the relevant React/TypeScript source, routes, layouts, components, types, dependencies, and configuration. Treat current source code as evidence; do not infer implementation from requirements, navigation labels, comments, or an earlier documentation snapshot.

Update the documentation under the repository-root `project-explanation/` directory:
- README.md
- 01-project-requirements.md
- 02-current-development-status.md
- 03-next-steps-checklist.md
- 04-development-phases.md
- 05-documentation-maintenance-prompt.md
- layouts/customer-layout.md
- layouts/agent-layout.md
- layouts/admin-layout.md

For this documentation task, do not modify, refactor, create, or delete application source files or configuration. Keep all documentation outside `src/`.

Compare the actual implementation with the customer, agent/support-manager, and administrator page/layout requirements. Update:
1. Current development status with source paths and the labels Completed, Partially Completed, Not Started, Blocked, or Not Verified as appropriate.
2. Completed and remaining Markdown checklist items. Check a task only after inspecting evidence that its stated outcome is implemented and verified.
3. Development phase progress, phase dependencies, deliverables, and completion criteria. Do not schedule work again when it is already completed.
4. Newly discovered gaps, known issues, route coverage, and validation results.
5. Each independent layout document, clearly separating verified existing implementation from required future work.

Preserve the frontend-only boundary. The frontend uses React, TypeScript, Tailwind CSS, React Router, Lucide React, reusable functional components, typed props, and callback functions. ASP.NET Core Web API and SQL Server are outside the current implementation scope. Never claim API calls, database operations, authentication/authorization, JWT handling, permission validation, ticket assignment algorithms, SLA calculations, workflow execution, backend business validations, or backend services are completed. If such code is found, describe it as present but incomplete/unverified and outside the current frontend scope; do not treat it as a finished feature.

Keep the documentation concise, consistent, source-backed, and honest about anything that could not be verified. Run only relevant non-invasive validation commands if useful; report their exact outcomes. Do not begin the next implementation phase.
```
