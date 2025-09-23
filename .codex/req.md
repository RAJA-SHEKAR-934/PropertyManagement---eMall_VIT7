# Requirements Overview

## Phase-0 Scope
- Establish monorepo with Spring Boot backend and Angular frontend shells.
- Deliver end-to-end authentication plus organization and user management flows.
- Scaffold remaining modules (spaces, pricing, booking, billing, complaint, notify, file) for later development.

## Product Capabilities
- Manage mall organizations and tenants with role-based staff access.
- Maintain space inventory and types, rate cards by day type/unit, and booking lifecycle.
- Handle pricing adjustments, invoicing, and payments.
- Track complaints with threaded comments and notification workflows.
- Provide alerts for vacancies, expirations, and critical operations.
- Deliver reports and dashboards for occupancy, revenue, and operational KPIs.

## Non-Functional Requirements
- Security: JWT-based stateless API auth, role/permission enforcement, secure password storage.
- Performance & Scalability: Efficient queries, pagination, cache-ready architecture.
- Availability: Target 99.99% uptime with health checks and monitoring.
- Observability: Structured logging, auditing of key actions, actuator endpoints.
- Deployability: Cloud-ready configuration support (profiles, env vars, Flyway migrations).
- Compatibility: Responsive UI, modern browsers, mobile-friendly layout.
