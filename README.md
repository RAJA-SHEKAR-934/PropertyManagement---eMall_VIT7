# eMall Property Management — Phase 0

This monorepo contains the Spring Boot backend and Angular admin shell for the eMall Property Management platform. Phase 0 delivers foundational authentication/authorization, organization and user management, and scaffolding for future modules.

## Repository Layout

```
emall/
  backend/   # Spring Boot 3 API (Java 17, Maven)
  frontend/  # Angular 17 admin UI (Material, Tailwind, Bootstrap)
.codex/       # Design notes, requirements, task tracking
```

## Backend (Spring Boot)

### Prerequisites
- Java 17+
- Maven Wrapper (included)
- SQLite (bundled) or MySQL 8 for production profile

### Quick Start
```bash
cd emall/backend
# Dev profile uses SQLite at ./data/emall-dev.sqlite
./mvnw spring-boot:run

# Override JWT secret during local runs
env JWT_SECRET=dev-secret-change-me ./mvnw spring-boot:run
```

### Profiles
- `dev` (default): SQLite database in `./data/emall-dev.sqlite`
- `prod`: MySQL — configure `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

Flyway migrations (`db/migration/{vendor}`) manage schema creation and seed the bootstrap admin (`admin@emall.local` / `Admin@123`).

### Testing
```bash
cd emall/backend
./mvnw test   # uses SQLite-backed profile
```

### Key Endpoints
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/users` (ADMIN)
- `GET /api/users` (ADMIN)
- `POST /api/orgs` / `GET /api/orgs` (ADMIN)
- Actuator health at `/actuator/health`

## Frontend (Angular)

### Prerequisites
- Node.js 18+
- npm

### Install & Run
```bash
cd emall/frontend
npm install
npm start            # serves at http://localhost:4200
```

The SPA expects the backend at `http://localhost:8080`. Update `src/environments` if the API lives elsewhere.

### Features
- Login screen with Material/Tailwind styling
- Dashboard overview with quick links
- Authenticated layout with role-aware navigation
- Users table (ADMIN role) with server paging
- Organizations table (ADMIN role)
- JWT interceptor, auth/role guards, and session persistence

## Admin Bootstrap
- Email: `admin@emall.local`
- Password: `Admin@123`

Change the password immediately in non-local environments.

## Next Steps
- Add Dockerfile/compose for consistent local setup
- Flesh out remaining domain modules (spaces, pricing, booking, etc.)
- Extend frontend to cover CRUD operations and richer analytics

## References
- Requirements, design notes, and change log live in `.codex/`
- `.codex/track.md` records atomic changes for this session
