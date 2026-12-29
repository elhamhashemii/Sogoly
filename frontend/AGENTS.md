# Sogoli Frontend — Engineering Guidelines

## 1. Technology Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Existing UI dependencies and design system

Do not replace existing dependencies or introduce new libraries without approval.

## 2. Folder Organization

Use the following conventions:

- `app/`: Next.js routes, layouts, loading and error boundaries.
- `components/ui/`: reusable primitive UI components.
- `components/shared/`: reusable application-level components.
- `components/layout/`: navigation, sidebar, header and layout components.
- `features/`: feature-specific components, hooks, types and logic.
- `lib/api/`: centralized API client and API utilities.
- `lib/utils/`: general utility functions.
- `lib/validations/`: frontend validation schemas.
- `hooks/`: genuinely shared React hooks.
- `types/`: shared application types.
- `constants/`: shared constants.

Do not create empty folders unnecessarily.

## 3. Component Architecture

- Keep components small and focused.
- Use reusable components when the same UI or behavior appears in multiple places.
- Keep feature-specific components inside their feature directory.
- Keep generic UI primitives independent of business logic.
- Prefer composition over large configurable components.
- Avoid deeply nested conditional rendering.
- Avoid unnecessary prop drilling.

Before creating a component, inspect existing components for possible reuse.

## 4. Next.js Guidelines

- Use App Router.
- Use Server Components by default.
- Add `"use client"` only when browser APIs, local interaction, or client-side state are required.
- Keep Client Components as small as practical.
- Use layouts for genuinely shared page structures.
- Use Route Groups to organize routes without affecting URLs.
- Implement loading and error states appropriately.
- Use route-level error boundaries when useful.
- Avoid putting all application views inside one large page component.

Pages should primarily compose feature components rather than contain all UI and business logic.

## 5. Routing

- Real destinations should have their own routes.
- Use dynamic routes for public provider profiles.
- Keep authentication and dashboard layouts separate where appropriate.
- Use meaningful and consistent URL structures.
- Do not create routes for every small tab or temporary UI state.

## 6. API Communication

- Centralize API communication.
- Do not scatter raw fetch calls throughout components.
- Keep API-related logic separate from presentation components.
- Use explicit TypeScript request and response types.
- Handle loading, errors, empty responses, and unavailable APIs.
- Do not silently replace production API failures with sample data.
- Never expose backend secrets to the browser.

## 7. State Management

- Use React state for local UI state.
- Use URL state for shareable navigation and filter state when appropriate.
- Avoid global state unless multiple distant parts of the application genuinely need shared client state.
- Do not introduce Redux or another state-management library without a clear requirement.
- Keep server data and client-only UI state conceptually separate.

## 8. Forms and Validation

- Use reusable form components.
- Validate user input.
- Keep validation rules consistent with backend requirements.
- Display understandable Persian validation and error messages.
- Prevent accidental duplicate submissions.
- Handle submission loading states.

## 9. Styling and Design System

- Use Tailwind CSS consistently.
- Preserve the existing Sogoli visual identity.
- Use shared design tokens for colors, spacing, typography, and radius.
- Avoid repeated hardcoded brand values.
- Support RTL throughout the application.
- Use responsive layouts with a mobile-first approach.
- Ensure consistent visual behavior across pages.
- Follow accessibility best practices.

Do not redesign existing screens unless explicitly requested.

## 10. Code Quality

- Use TypeScript strict typing.
- Avoid `any`.
- Avoid oversized components.
- Avoid unnecessary useEffect hooks.
- Prefer derived state over duplicated state.
- Extract reusable logic into hooks or utilities when appropriate.
- Keep business rules out of presentation components.
- Avoid unnecessary client-side rendering.

## 11. Existing Code Protection

- Inspect existing code before refactoring.
- Preserve current functionality.
- Do not remove sample or preview functionality without understanding its purpose.
- Keep sample data separate from real production data.
- Avoid broad rewrites when incremental extraction is sufficient.

## 12. Verification

After changes, run the relevant checks:

- TypeScript type checking.
- ESLint.
- Relevant frontend tests.
- Production build when appropriate.

Report any unresolved errors honestly.