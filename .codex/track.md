# Change Log

2025-09-23T22:50:10+05:30 - Codex - Established monorepo skeleton (emall/backend, emall/frontend), migrated existing Spring project assets under backend, and created initial .codex artifacts capturing requirements/design/tasks for Phase-0. Catalogued existing auth components for reuse: emall/backend/src/main/java/com/example/demo/configuration/SecurityConfig.java, emall/backend/src/main/java/com/example/demo/service/userService.java, emall/backend/src/main/java/com/example/demo/controller/userController.java, emall/backend/src/main/java/com/example/demo/model/User.java, emall/backend/src/main/java/com/example/demo/repository/UserRepo.java.

2025-09-23T22:52:01+05:30 - Codex - Updated backend Maven coordinates and dependencies to Spring Boot 3 stack requirements (security, validation, JPA, JWT, Flyway, MySQL, SQLite, Actuator, Testcontainers).

2025-09-23T22:52:42+05:30 - Codex - Replaced legacy application.properties with profile-aware application.yml configuring dev SQLite and prod MySQL datasources plus Flyway and auth settings.

2025-09-23T22:53:21+05:30 - Codex - Added EmallApplication entry point under com.emall with JPA auditing enabled to anchor new package structure.

2025-09-23T22:55:18+05:30 - Codex - Introduced common package (ApiResponse, paging DTO, exception handler hierarchy, auditing base entity, auditor-aware bean) to support shared backend concerns.

2025-09-23T23:04:12+05:30 - Codex - Scaffolded domain modules with audited entities and repositories (org: Organization/Address; user: Role/User/UserRole; space, pricing, booking, billing, complaint, notify, file).

2025-09-23T23:09:57+05:30 - Codex - Authored Flyway V1/V2 migrations for MySQL and SQLite (roles/users/org seeds plus catalog scaffolds) and aligned Flyway locations for vendor-specific execution.

2025-09-23T23:10:27+05:30 - Codex - Removed legacy com.example.demo scaffold to complete migration to com.emall package structure.

2025-09-23T23:24:32+05:30 - Codex - Implemented JWT security stack (services, filter, config), auth/org/user controllers with DTOs/services, and added Flyway-backed integration tests plus test profile configuration.

2025-09-23T23:49:45+05:30 - Codex - Scaffolded Angular frontend (Material + Tailwind + Bootstrap), built auth flow with guards/interceptor/services, and added dashboard/login/users/orgs pages hitting backend APIs.

2025-09-23T23:51:53+05:30 - Codex - Updated Phase-0 checklist and wrote root README detailing backend/frontend workflows and environment configuration.
