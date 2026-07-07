# Frontend Architecture Baseline

## App Structure

- `src/app`: route entrypoints and layouts.
- `src/features/<feature>`: feature-first UI/business modules.
- `src/components/ui`: reusable design-system primitives.
- `src/components/shared`: reusable composed components (table, form, filters).
- `src/lib`: shared utils, API clients, query client setup, constants.

## Feature Rules

1. Pages should be thin and delegate to feature components.
2. Data access should go through feature API functions + TanStack Query hooks.
3. Forms must use React Hook Form + Zod schema validation.
4. Permission-aware UI must use shared guards (`PermissionGate`).
5. Tables/list pages must provide loading, empty, and error states.

## UI/UX Baseline

- Prefer shadcn/ui primitives.
- Use responsive layouts first.
- Use accessible labels and semantic structure.
- Keep components focused and composable.
