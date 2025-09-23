# High-Level Design

## Backend Modules (Spring Boot)
- `common`: shared responses, exceptions, auditing utilities.
- `security`: JWT tokens, authentication endpoints, filters, password encoding.
- `modules.org`: organization and address entities with services/controllers.
- `modules.user`: user, role, and membership management.
- `modules.space`: scaffolds for space types, business spaces, blackout windows.
- `modules.pricing`: scaffolds for day types, holidays, and rate cards.
- `modules.booking`: scaffolds for bookings and price adjustments.
- `modules.billing`: scaffolds for invoices and payments.
- `modules.complaint`: scaffolds for complaints and comments.
- `modules.notify`: scaffolds for notifications and audit logs.
- `modules.file`: scaffolds for attachments/storage abstractions.

## Data Management
- Profiles: `dev` uses SQLite file database (`./data/emall-dev.sqlite`), `prod` targets MySQL with env-driven connection.
- Flyway migrations establish schema and seed core data (roles, admin user).
- JPA auditing for `createdAt`/`updatedAt` across entities.

## Security
- Stateless JWT authentication with `JWT_SECRET` and configurable expiry (`JWT_EXP_MINUTES`, default 60).
- Endpoints: `/api/auth/login`, `/api/auth/register` (optional), `/api/auth/me`.
- Role constants: `ADMIN`, `MARKETING_STAFF`, `SPACE_OWNER` with `@PreAuthorize` checks.
- CORS for `http://localhost:4200` and actuator health/info exposure.

## Frontend (Angular 17+)
- Angular Material + Tailwind styling; Bootstrap utilities layered in.
- Pages: login, dashboard, users (admin), orgs (admin).
- Auth service pulls `/api/auth/me`, interceptor adds bearer tokens, guards enforce login/roles.

## Tooling & Structure
- Monorepo layout under `emall/` with backend and frontend subprojects.
- `.codex` workspace files track requirements, design, tasks, and session change log.
