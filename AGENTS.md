# Sogoli — Project Engineering Guidelines

## 1. Project Overview

Sogoli is a personal services booking platform connecting independent service providers with customers.

The MVP supports:
- Provider registration and profile management.
- Service creation and management.
- Automatic availability calculation.
- Customer booking.
- Booking management.
- Phone OTP and password-based authentication.

The initial development priority is the Provider Panel, while maintaining a complete architecture for the customer booking journey.

## 2. Project Structure

The repository contains two independent applications:

- `/frontend`: Next.js, TypeScript, Tailwind CSS.
- `/backend`: NestJS, TypeScript, TypeORM, MySQL.

Keep the existing project structure unless a change is necessary and approved.

## 3. Architecture Principles

- Use feature-based architecture in the frontend.
- Use modular architecture in the backend.
- Follow separation of concerns.
- Keep business logic separate from presentation logic.
- Prefer small, reusable, single-responsibility components.
- Avoid unnecessary abstractions and overengineering.
- Keep feature-specific code close to its feature.
- Reuse existing utilities and components before creating new ones.

## 4. General Coding Standards

- Use TypeScript.
- Prefer explicit and accurate types.
- Avoid `any` unless there is a documented reason.
- Use consistent naming conventions.
- Write readable and maintainable code.
- Handle loading, empty, success, and error states.
- Do not leave dead code, unused imports, or debugging statements.
- Do not duplicate business logic.

## 5. Product and Business Rules

- A User may act as a customer and may also own a provider profile.
- Provider ownership and permissions must be explicitly enforced.
- Providers manage their own profiles, services, availability, and bookings.
- Service duration is a core input to booking calculations.
- Availability must be calculated using provider working hours, existing bookings, and manually blocked periods.
- Booking creation must prevent overlapping reservations.
- Never trust frontend availability calculations as the final source of truth.
- The backend is responsible for validating booking availability.
- Store and compare dates consistently, accounting for time zones.
- Support Persian language and RTL presentation.

## 6. API and Data Integrity

- Use REST APIs.
- Define explicit request and response contracts.
- Validate all incoming data.
- Never expose sensitive information.
- Handle authorization on the backend.
- Protect provider-owned resources from unauthorized access.
- Use database transactions where data consistency requires them.
- Use TypeORM migrations for schema changes in production.
- Never make destructive database changes without explicit approval.

## 7. Security

- Never expose secrets, credentials, or private environment variables.
- Never commit `.env` files.
- Authentication and authorization must be enforced server-side.
- Do not trust client-provided user IDs or ownership information.
- Validate and sanitize external input.
- Never log passwords, OTP codes, or authentication tokens.

## 8. Working with Existing Code

Before modifying an existing feature:

1. Inspect its implementation and dependencies.
2. Identify existing reusable components and utilities.
3. Understand its current behavior.
4. Preserve working functionality.
5. Make the smallest appropriate change.

Do not rewrite entire pages or modules when incremental refactoring is sufficient.

Do not change the visual design unless explicitly requested.

## 9. Dependencies

- Prefer existing dependencies.
- Do not install new packages without explaining why.
- Do not upgrade or remove existing packages without approval.
- Avoid introducing unnecessary state-management or architecture libraries.

## 10. Quality Assurance

After implementation:

- Run relevant lint checks.
- Run TypeScript checks.
- Run relevant tests.
- Run builds when appropriate.
- Report all failures honestly.
- Never claim that something works without verifying it.

## 11. Task Execution Rules

Before starting substantial work:

1. Understand the task.
2. Inspect relevant files.
3. Identify affected features.
4. Explain the implementation plan.
5. Identify potential risks.

After implementation, report:

- Files created or modified.
- What changed.
- Important architectural decisions.
- Tests and checks performed.
- Known limitations.

Never perform destructive or broad refactoring without approval.

## 12. Scope Control

Build only what is needed for the current MVP.

Do not introduce microservices, complex distributed systems, unnecessary design patterns, or speculative features.

Maintain a clean, practical, scalable codebase.