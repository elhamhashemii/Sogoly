# Sogoli Backend — Engineering Guidelines

## 1. Technology Stack

- NestJS
- TypeScript
- TypeORM
- MySQL
- REST API

Keep the existing backend stack unless a change is explicitly approved.

## 2. Architecture

Use NestJS modular architecture.

Organize business capabilities into independent modules:

- AuthModule
- UsersModule
- ProvidersModule
- ServicesModule
- AvailabilityModule
- BookingsModule

Each module should have a clearly defined responsibility.

Do not introduce unnecessary layers or abstractions.

## 3. Module Organization

A typical feature module should follow this structure where appropriate:

- module
- controller
- service
- entity
- dto
- guards or policies when needed

Keep feature-specific code inside its module.

Use `common/` only for genuinely shared functionality.

## 4. Controllers

- Controllers handle HTTP requests and responses.
- Keep controllers thin.
- Delegate business logic to services.
- Validate incoming request data through DTOs.
- Never accept unvalidated `any` request bodies.
- Apply authentication and authorization where required.
- Use appropriate HTTP status codes.
- Return consistent API responses.

## 5. Services and Business Logic

- Keep business logic inside services or appropriate domain-level classes.
- Avoid putting business rules inside controllers.
- Keep methods focused and maintainable.
- Avoid duplicated business logic.
- Handle expected errors explicitly.
- Use dependency injection consistently.

## 6. DTO and Validation

- Use explicit DTO classes for incoming data.
- Use class-validator and class-transformer where appropriate.
- Configure a global ValidationPipe.
- Validate required fields, types, formats, and constraints.
- Do not trust client-provided ownership or identity information.
- Never use database entities directly as unrestricted request bodies.

## 7. Database and TypeORM

- Use TypeORM entities and relationships.
- Define explicit column types and constraints.
- Use appropriate indexes.
- Enforce unique provider slugs.
- Use migrations for schema evolution.
- Do not rely on `synchronize: true` in production.
- Do not make destructive schema changes without approval.
- Use transactions when multiple database operations must succeed or fail together.
- Prevent inconsistent or overlapping booking records.

## 8. Authentication and Authorization

Support:

- Phone number OTP authentication.
- Password-based authentication.
- Secure password hashing.
- OTP expiration and single-use verification.
- Secure session or token management.
- Server-side authorization.

Never store plain-text passwords.

Never log OTP codes, passwords, or authentication tokens.

Authentication and authorization are different concerns; a valid authenticated user must not automatically gain access to every resource.

## 9. Provider Ownership

- A provider profile must be associated with an authenticated user.
- Providers may manage only their own resources.
- Verify ownership on the backend for every protected operation.
- Never trust provider IDs submitted by the frontend as proof of ownership.
- Customers may access public provider information but not private provider data.

## 10. Booking and Availability Domain

Booking and availability logic are critical business rules.

- Service duration must be considered when calculating available times.
- Availability must account for provider working hours.
- Existing confirmed or otherwise blocking bookings must be considered.
- Manually blocked periods must be respected.
- Buffer time should be supported when required.
- Use consistent time-zone handling.
- The backend is the final authority for availability.
- Revalidate availability during booking creation.
- Prevent overlapping bookings and race conditions.
- Use appropriate database transactions and concurrency safeguards.
- Define clear booking statuses and allowed status transitions.

Do not rely on frontend calculations for booking integrity.

## 11. API Design

- Use REST conventions.
- Use meaningful resource-oriented endpoints.
- Use appropriate HTTP methods and status codes.
- Keep request and response contracts explicit.
- Handle not-found and validation errors consistently.
- Do not expose internal database fields or sensitive information unnecessarily.
- Add pagination and filtering when needed.

## 12. Security

- Restrict CORS to approved origins.
- Keep secrets in environment variables.
- Validate external input.
- Protect private routes.
- Apply ownership checks.
- Avoid sensitive information in logs.
- Do not expose stack traces or internal details to production clients.

## 13. Testing

Prioritize tests for:

- Authentication.
- Provider ownership.
- Provider creation and updates.
- Service management.
- Availability calculations.
- Booking creation.
- Booking overlap prevention.
- Booking status transitions.

Test important business rules, not only implementation details.

## 14. Existing Code Protection

- Inspect existing modules before changing them.
- Preserve working functionality.
- Refactor incrementally.
- Avoid rewriting working modules without justification.
- Do not delete existing entities or database data without explicit approval.

## 15. Verification

After implementation:

- Run TypeScript checks.
- Run ESLint.
- Run relevant unit and integration tests.
- Verify database-related changes carefully.
- Report any unresolved issues honestly.