# eMall Property Management System

A comprehensive property management platform designed for managing commercial spaces, bookings, tenants, and operations in shopping malls and commercial complexes.

## 📋 Overview

eMall is a full-stack property management system that enables mall operators to efficiently manage:
- **Business Spaces**: Offices, retail shops, conference rooms, food stalls, studios, warehouses
- **Bookings & Reservations**: Real-time availability, pricing, and booking management
- **Tenant Management**: User accounts, organizations, roles, and permissions
- **Financial Operations**: Invoices, payments, rate cards, and revenue tracking
- **Maintenance**: Complaints, requests, and resolution tracking
- **Analytics**: Dashboard with KPIs, charts, and business intelligence

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.5.5
- **Language**: Java 17
- **Database**:
  - Development: SQLite 3.46
  - Production: MySQL 8.0 (supported)
- **ORM**: Hibernate/JPA
- **Migration**: Flyway
- **Security**: JWT-based authentication with Spring Security
- **Build Tool**: Maven 3.9+

### Frontend
- **Framework**: Angular 17 (Standalone Components)
- **UI Library**: Angular Material 17
- **Styling**:
  - TailwindCSS 3.4
  - Bootstrap 5 (Forms)
  - Custom SCSS
- **Charts**: Chart.js 4.5 with ng2-charts
- **State Management**: RxJS 7, Angular Signals
- **Build Tool**: Angular CLI with esbuild

### Authentication & Authorization
- **JWT Tokens**: HttpOnly cookies with 60-minute expiration
- **Roles**: ADMIN, MARKETING_STAFF, SPACE_OWNER
- **Guards**: Route-based role protection
- **Interceptors**: Automatic token attachment

## 🚀 Quick Start Guide

### Prerequisites
- **Java**: JDK 17 or higher ([Download](https://adoptium.net/))
- **Node.js**: v18 or higher ([Download](https://nodejs.org/))
- **npm**: 9+ (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))

### Step 1: Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd emall/backend
   ```

2. **Run the application** (Maven wrapper auto-downloads dependencies):

   On Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

   On Linux/Mac:
   ```bash
   ./mvnw spring-boot:run
   ```

3. **Verify backend is running**:
   - API Base URL: http://localhost:8081/api
   - Health Check: http://localhost:8081/actuator/health
   - You should see: `{"status":"UP"}`

4. **Database Details**:
   - **Development Profile (default)**: SQLite
     - Location: `emall/backend/data/emall-dev.sqlite`
     - Auto-created on first run
     - Flyway migrations run automatically
   - **Production Profile**: MySQL 8.0+
     - Configure in `application.yml` (see Database Configuration section)
     - Set environment variables: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

### Step 2: Frontend Setup

1. **Navigate to frontend directory** (in a new terminal):
   ```bash
   cd emall/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This installs:
   - Angular 17.3.0
   - Angular Material 17.3.10
   - TailwindCSS 3.4.17
   - Bootstrap 5.3.8
   - Chart.js 4.5.0
   - FullCalendar 6.1.15
   - And other dependencies

3. **Start development server**:
   ```bash
   npm start
   ```

   Or explicitly:
   ```bash
   ng serve
   ```

4. **Access the application**:
   - Frontend URL: http://localhost:4200
   - Browser should auto-open
   - Backend API calls go to: http://localhost:8081/api

5. **Build for production**:
   ```bash
   npm run build
   ```

   Output location: `emall/frontend/dist/frontend/browser/`

### Step 3: Login to Application

Use these default credentials:

**Admin Account**:
- Email: `admin@emall.local`
- Password: `test123`

See "Default Credentials" section below for more test users.

## 🔑 Default Credentials

### Admin User
- **Email**: `admin@emall.local`
- **Password**: `test123`
- **Role**: ADMIN

### Test Users (All with password: `test123`)

**Marketing Staff**:
- `priya.sharma@emall.local` - MARKETING_STAFF
- `rajesh.kumar@emall.local` - MARKETING_STAFF

**Space Owners**:
- `amit.patel@techhub.com` - SPACE_OWNER (TechHub Mumbai)
- `sneha.reddy@retailparadise.in` - SPACE_OWNER (Retail Paradise Delhi)
- `vikram.singh@creative.com` - SPACE_OWNER (Creative Studios Bangalore)
- `anita.verma@foodcourt.in` - SPACE_OWNER (Food Court Central)
- `rahul.mehta@gmail.com` - SPACE_OWNER
- `kavita.joshi@yahoo.com` - SPACE_OWNER

## 🗄️ Database Configuration

### Development Environment (SQLite)

**Automatic Setup** - No configuration needed!
- Database Type: SQLite 3.46.1.3
- Location: `emall/backend/data/emall-dev.sqlite`
- Driver: `org.sqlite.JDBC`
- Connection URL: `jdbc:sqlite:./data/emall-dev.sqlite`
- Flyway Migrations: Auto-run on startup
- JPA DDL: `none` (Flyway manages schema)

**Configuration** (in `application.yml` under `dev` profile):
```yaml
spring:
  datasource:
    url: jdbc:sqlite:./data/emall-dev.sqlite
    driver-class-name: org.sqlite.JDBC
  jpa:
    hibernate:
      ddl-auto: none
    show-sql: true
    properties:
      hibernate:
        dialect: org.hibernate.community.dialect.SQLiteDialect
  flyway:
    enabled: true
    locations: classpath:db/migration/common,classpath:db/migration/{vendor}
    baseline-on-migrate: true
```

### Production Environment (MySQL)

**Prerequisites**:
1. MySQL 8.0+ installed and running
2. Create database: `CREATE DATABASE emall;`
3. Create user with permissions

**Configuration** (in `application.yml` under `prod` profile):
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/emall?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
    username: emall
    password: emall
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    hibernate:
      ddl-auto: none
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.MySQLDialect
  flyway:
    enabled: true
    locations: classpath:db/migration/common,classpath:db/migration/{vendor}
    baseline-on-migrate: true
```

**Environment Variables** (recommended for production):
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 3306)
- `DB_NAME` - Database name (default: emall)
- `DB_USER` - Database username (default: emall)
- `DB_PASSWORD` - Database password (default: emall)

**Run with Production Profile**:
```bash
# Windows
mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=prod

# Linux/Mac
./mvnw spring-boot:run -Dspring-boot.run.profiles=prod
```

### Seed Data (Included)

The database comes pre-populated with sample data:
- **4 Organizations**: TechHub Mumbai, Retail Paradise Delhi, Creative Studios Bangalore, Food Court Central
- **9 Users**: 1 admin, 2 marketing staff, 6 space owners
- **8 Space Types**: Office, Conference Room, Retail Shop, Food Stall, Warehouse, Studio, Cafeteria, Meeting Room
- **15 Business Spaces**: Various spaces across organizations
- **12 Bookings**: Mix of past, current, and future bookings
- **6 Complaints**: Sample maintenance and facility issues
- **Rate Cards**: Pricing structures by space type and day type (Weekday/Weekend/Holiday)
- **Invoices & Payments**: Sample financial transactions

**Resetting Database** (Development Only):
```bash
# Stop backend, delete database file, restart
rm emall/backend/data/emall-dev.sqlite
# Restart backend - Flyway will recreate everything
```

### Migration Files

Location: `emall/backend/src/main/resources/db/migration/sqlite/`

1. **V1__core_users_roles_org.sql** - Core tables (users, roles, organizations, addresses)
2. **V2__scaffold_core_catalog.sql** - Business tables (spaces, bookings, complaints, invoices, payments, etc.)
3. **V3__seed_sample_data.sql** - Sample data for testing and development

## 🌐 Developer Notes

### API Configuration
- **Base URL**: `http://localhost:8081/api`
- **Server Port**: 8081 (configurable in `application.yml`)
- **Authentication Endpoints**:
  - `POST /api/auth/login` - User login
  - `POST /api/auth/register` - User registration (if enabled)
  - `GET /api/auth/me` - Get current user
- **Protected Endpoints**: Require `Authorization: Bearer <token>` header
- **CORS**: Enabled for `http://localhost:4200` (configurable)
- **JWT Configuration**:
  - Secret: Defined in `application.yml` (change for production!)
  - Expiration: 60 minutes (configurable via `JWT_EXP_MINUTES` env var)
  - Self-registration: Enabled (configurable via `emall.auth.allow-self-register`)

### Frontend Configuration
- **Dev Server**: http://localhost:4200
- **API Base URL**: http://localhost:8081/api (configured in `environment.ts`)
- **Environment Files**:
  - Development: `src/environments/environment.ts`
  - Production: `src/environments/environment.prod.ts` (not tracked in git)
- **Angular CLI**: v17.3.17
- **TypeScript**: v5.4.2
- **Node Version**: v18+ required

### Framework & Library Versions

**Backend**:
- Spring Boot: 3.5.5
- Java: 17
- SQLite JDBC: 3.46.1.3
- MySQL Connector: 8.4.0
- JJWT: 0.11.5
- Hibernate Community: 6.5.2.Final

**Frontend**:
- Angular: 17.3.0
- Angular Material: 17.3.10
- Angular CDK: 17.3.10
- TailwindCSS: 3.4.17
- Bootstrap: 5.3.8
- Chart.js: 4.5.0
- ng2-charts: 5.0.4
- FullCalendar: 6.1.15
- RxJS: 7.8.0
- TypeScript: 5.4.2

## 🏗️ Module Overview

### Fully Implemented Modules

#### 1. Authentication & Authorization Module
- JWT-based authentication with 60-minute token expiration
- Role-based access control (ADMIN, MARKETING_STAFF, SPACE_OWNER)
- Self-registration for space owners
- Password hashing with BCrypt
- Protected routes and method-level security

#### 2. Dashboard Module
- Real-time KPI metrics from database
- Revenue trend charts (6-month history)
- Space utilization visualization
- Complaint status tracking
- Role-based feature cards

#### 3. User Management Module
- Complete CRUD operations
- User-role assignment
- Organization association
- Status management (ACTIVE, INACTIVE, SUSPENDED)
- Admin-only access

#### 4. Organization Management Module
- Organization CRUD with address management
- Contact information (email, phone, website)
- Admin-only creation and deletion

#### 5. **NEW** - Space Management Module
- **Backend**: Full CRUD API with 8 endpoints
- **Frontend**: List view, add/edit dialogs, status badges
- **Features**:
  - Business space creation and management
  - Space type categorization (Office, Conference Room, Retail, etc.)
  - Floor area tracking
  - Status management (Available, Occupied, Maintenance)
  - Organization assignment
  - Responsive table with pagination

#### 6. **NEW** - Bookings System Module
- **Backend**: Full CRUD API with 6 endpoints
- **Frontend**: Calendar-friendly booking interface
- **Features**:
  - Create and manage space bookings
  - Date range selection with validation
  - User and space association
  - Status workflow (Draft, Confirmed, Cancelled, Completed)
  - Amount tracking
  - Date conflict prevention

#### 7. **NEW** - Complaints Management Module
- **Backend**: Full CRUD API with 6 endpoints
- **Frontend**: Complaint submission and tracking
- **Features**:
  - Submit complaints for organizations
  - Title and description fields
  - Status workflow (Open, In Progress, Resolved, Closed)
  - User association
  - Priority tracking
  - Comment system support (entity exists)

#### 8. Calendar Module
- FullCalendar integration
- Event creation for bookings, maintenance, meetings
- Month/Week/Day views
- Event type color coding
- **Status**: Frontend complete, ready for booking API integration

#### 9. Reports Module
- Occupancy reports with charts
- Revenue analytics
- Maintenance statistics
- User activity tracking
- Export functionality
- **Status**: Frontend complete, backend stubs provided

### Key Features Implemented

#### Dashboard
- Real-time KPI metrics (Today's Bookings, Monthly Revenue, Occupancy Rate, Open Complaints)
- Interactive charts (Revenue Trend, Space Utilization, Complaint Status)
- Loading states and skeleton animations
- Responsive design (mobile, tablet, desktop)

#### Authentication
- JWT-based login/logout
- Self-registration (configurable)
- Role-based access control
- Password validation (8+ chars, uppercase, lowercase, number, special char)

#### User Management
- User CRUD operations
- Role assignment (ADMIN, MARKETING_STAFF, SPACE_OWNER)
- Organization assignment
- Status management (ACTIVE, INACTIVE, SUSPENDED)

#### Space Management
- Multiple space types (Office, Conference Room, Retail, Food Stall, Studio, etc.)
- Pricing with rate cards (day type-based)
- Availability tracking
- Floor area and capacity management

#### Booking System
- Create, view, update bookings
- Status workflow (DRAFT → CONFIRMED → COMPLETED)
- Date range validation
- Total amount calculation

#### Complaint Tracking
- Report complaints
- Status tracking (OPEN → IN_PROGRESS → RESOLVED → CLOSED)
- Priority levels
- Comment/update system

## 📁 Folder Structure

```
PropertyManagement---eMall_VIT7/
├── emall/                          # Main working project
│   ├── backend/                    # Spring Boot backend
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── java/com/emall/
│   │   │   │   │   ├── auth/       # Authentication module
│   │   │   │   │   ├── modules/    # Feature modules
│   │   │   │   │   │   ├── dashboard/
│   │   │   │   │   │   ├── user/
│   │   │   │   │   │   ├── organization/
│   │   │   │   │   │   ├── space/
│   │   │   │   │   │   ├── booking/
│   │   │   │   │   │   └── complaint/
│   │   │   │   │   ├── core/       # Shared utilities
│   │   │   │   │   └── EmallApplication.java
│   │   │   │   └── resources/
│   │   │   │       ├── application.yml
│   │   │   │       └── db/migration/
│   │   │   │           └── sqlite/
│   │   │   │               ├── V1__core_users_roles_org.sql
│   │   │   │               ├── V2__scaffold_core_catalog.sql
│   │   │   │               └── V3__seed_sample_data.sql
│   │   │   └── test/
│   │   ├── data/                   # SQLite database
│   │   ├── pom.xml
│   │   └── mvnw (mvnw.cmd)
│   │
│   └── frontend/                   # Angular frontend
│       ├── src/
│       │   ├── app/
│       │   │   ├── core/           # Core services, guards, interceptors
│       │   │   │   ├── guards/
│       │   │   │   ├── interceptors/
│       │   │   │   ├── models/
│       │   │   │   ├── services/
│       │   │   │   └── config/
│       │   │   ├── pages/          # Feature pages
│       │   │   │   ├── dashboard/
│       │   │   │   ├── login/
│       │   │   │   ├── signup/
│       │   │   │   ├── users/
│       │   │   │   ├── orgs/
│       │   │   │   ├── calendar/
│       │   │   │   └── reports/
│       │   │   ├── shared/         # Shared components, styles
│       │   │   │   └── styles/
│       │   │   │       ├── material-theme-overrides.scss
│       │   │   │       └── snackbar-themes.scss
│       │   │   ├── layout/         # Header, sidebar
│       │   │   ├── app.component.ts
│       │   │   ├── app.routes.ts
│       │   │   └── app.config.ts
│       │   ├── environments/
│       │   ├── styles.scss
│       │   └── index.html
│       ├── angular.json
│       ├── package.json
│       └── tsconfig.json
│
├── archive/                        # Reference and legacy code
│   ├── PropertyMall_reference/     # Original PropertyMall UI
│   ├── .codex/                     # Legacy tool files
│   └── .kiro/                      # Legacy tool files
│
├── .claude/                        # AI assistant specs and progress
│   └── progress/                   # Documentation and summaries
│       ├── DATA_INTEGRATION_SUMMARY.md
│       ├── DATABASE_POPULATION_SUMMARY.md
│       ├── LOGIN_SIGNUP_VERIFICATION_GUIDE.md
│       ├── MATERIAL_THEME_FIX_SUMMARY.md
│       ├── PROPERTYMALL_INTEGRATION_*.md
│       └── UI_REFINEMENT_SUMMARY.md
│
├── .git/                           # Git repository
├── .gitignore
└── README.md                       # This file
```

## 🎨 Design System

### PropertyMall Color Palette
- **Primary Blue**: `#1a73e8` (buttons, links, active states)
- **Dark Blue**: `#1557b0` (hover states)
- **Text Primary**: `#202124` (headings, main text)
- **Text Secondary**: `#5f6368` (labels, hints)
- **Error Red**: `#ea4335` (validation errors)
- **Success Green**: `#34a853` (success states)
- **Warning Yellow**: `#fbbc04` (warnings, alerts)
- **Background Light**: `#f5f7fa` (page background)
- **Card Background**: `#ffffff` (white cards)

### Typography
- **Font Family**: Roboto, "Helvetica Neue", sans-serif
- **Headings**: Bold, 500-600 weight
- **Body**: Regular, 400 weight
- **Code**: Monospace

### Spacing
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **XLarge**: 32px

## 📊 Database Schema

### Core Tables
- `users` - User accounts with authentication
- `roles` - System roles (ADMIN, MARKETING_STAFF, SPACE_OWNER)
- `user_roles` - User-role assignment
- `organizations` - Mall/complex organizations
- `addresses` - Organization addresses

### Catalog Tables
- `space_types` - Types of rentable spaces
- `business_spaces` - Actual rentable units
- `day_types` - Weekday, Weekend, Holiday
- `rate_cards` - Pricing rules

### Operations Tables
- `bookings` - Space reservations
- `invoices` - Billing records
- `payments` - Payment transactions
- `complaints` - Maintenance requests
- `complaint_comments` - Follow-up discussions
- `notifications` - User notifications
- `public_holidays` - Holiday calendar

## 🔐 Security Features

- **Password Hashing**: BCrypt with strength 12
- **JWT Tokens**: 60-minute expiration
- **CORS Protection**: Configured allowed origins
- **SQL Injection Protection**: JPA/Hibernate parameterized queries
- **XSS Protection**: Angular sanitization
- **CSRF Protection**: Spring Security CSRF tokens
- **Role-Based Access**: Method-level security with `@PreAuthorize`

## 📈 Performance Optimizations

### Backend
- **Connection Pooling**: HikariCP (default Spring Boot)
- **Query Optimization**: JPA fetch strategies, indexed columns
- **Caching**: Second-level cache disabled (can be enabled)
- **Lazy Loading**: Related entities loaded on demand

### Frontend
- **Lazy Loading**: Feature modules loaded on demand
- **Change Detection**: OnPush strategy for components
- **AOT Compilation**: Production builds
- **Tree Shaking**: Unused code removed
- **Bundle Optimization**: Code splitting, minification

## 🧪 Testing

### Backend Tests
```bash
cd emall/backend
./mvnw test
```

### Frontend Tests
```bash
cd emall/frontend
npm test                # Unit tests (Karma/Jasmine)
npm run test:coverage   # Coverage report
npm run e2e             # End-to-end tests (if configured)
```

## 🚢 Deployment

### Backend Deployment
1. Build JAR:
   ```bash
   ./mvnw clean package -DskipTests
   ```

2. Run JAR:
   ```bash
   java -jar target/emall-backend-0.0.1-SNAPSHOT.jar
   ```

3. Environment Variables:
   - `SPRING_DATASOURCE_URL` - Database connection
   - `SPRING_DATASOURCE_USERNAME` - DB username
   - `SPRING_DATASOURCE_PASSWORD` - DB password
   - `EMALL_AUTH_JWT_SECRET` - JWT secret key

### Frontend Deployment
1. Build for production:
   ```bash
   npm run build
   ```

2. Serve `dist/frontend/` with:
   - **Nginx**: Static file server
   - **Apache**: With mod_rewrite
   - **Cloud**: AWS S3, Netlify, Vercel

3. Configure API endpoint in environment:
   - Edit `src/environments/environment.prod.ts`
   - Set `apiUrl` to production backend URL

## 📝 API Documentation

### Authentication Endpoints
```
POST   /api/auth/login          - User login (returns JWT token)
POST   /api/auth/register       - User self-registration (SPACE_OWNER only)
GET    /api/auth/me             - Get current user profile
```

### Dashboard Endpoints
```
GET    /api/dashboard/stats     - Dashboard KPIs and statistics
```

### User Management Endpoints
```
GET    /api/users               - List all users (paginated, ADMIN only)
GET    /api/users/{id}          - Get user by ID
POST   /api/users               - Create user (ADMIN only)
PUT    /api/users/{id}          - Update user
DELETE /api/users/{id}          - Delete user (ADMIN only)
```

### Organization Management Endpoints
```
GET    /api/organizations       - List all organizations
GET    /api/organizations/{id}  - Get organization by ID
POST   /api/organizations       - Create organization (ADMIN only)
PUT    /api/organizations/{id}  - Update organization (ADMIN only)
DELETE /api/organizations/{id}  - Delete organization (ADMIN only)
```

### Space Management Endpoints
```
GET    /api/spaces              - List business spaces (paginated)
GET    /api/spaces/all          - List all spaces (no pagination)
GET    /api/spaces/{id}         - Get space by ID
POST   /api/spaces              - Create space (ADMIN, MARKETING_STAFF)
PUT    /api/spaces/{id}         - Update space (ADMIN, MARKETING_STAFF)
DELETE /api/spaces/{id}         - Delete space (ADMIN only)
GET    /api/spaces/types        - List all space types
GET    /api/spaces/types/{id}   - Get space type by ID
```

### Booking Management Endpoints
```
GET    /api/bookings            - List bookings (paginated)
GET    /api/bookings/all        - List all bookings (no pagination)
GET    /api/bookings/{id}       - Get booking by ID
POST   /api/bookings            - Create booking (authenticated users)
PUT    /api/bookings/{id}       - Update booking (authenticated users)
DELETE /api/bookings/{id}       - Delete booking (ADMIN, MARKETING_STAFF)
```

### Complaint Management Endpoints
```
GET    /api/complaints          - List complaints (paginated)
GET    /api/complaints/all      - List all complaints (no pagination)
GET    /api/complaints/{id}     - Get complaint by ID
POST   /api/complaints          - Submit complaint (authenticated users)
PUT    /api/complaints/{id}     - Update complaint status (ADMIN, MARKETING_STAFF)
DELETE /api/complaints/{id}     - Delete complaint (ADMIN only)
```

### Report Endpoints
```
GET    /api/reports/occupancy   - Occupancy report with metrics
GET    /api/reports/revenue     - Revenue analytics report
GET    /api/reports/maintenance - Maintenance/complaint statistics
```

## 🐛 Troubleshooting

### Backend Issues

**Port 8081 already in use**:
```bash
# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8081 | xargs kill -9
```

**Database migration failed**:
- Check Flyway migration files in `src/main/resources/db/migration/sqlite/`
- Verify SQL syntax for SQLite
- Delete `data/emall-dev.sqlite` and restart (development only)

**Authentication fails**:
- Verify JWT secret in `application.yml`
- Check password hash compatibility (BCrypt $2a vs $2b)
- Clear browser cookies/local storage

### Frontend Issues

**npm install fails**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**Build fails**:
- Check Angular version compatibility
- Verify TypeScript version
- Run `ng update` for migration suggestions

**API calls fail (CORS)**:
- Verify backend CORS configuration
- Check frontend `environment.ts` API URL
- Use browser DevTools Network tab for debugging

## 📚 Resources

### Documentation
- [Spring Boot Docs](https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/)
- [Angular Docs](https://angular.io/docs)
- [Angular Material](https://material.angular.io/)
- [TailwindCSS](https://tailwindcss.com/docs)
- [Chart.js](https://www.chartjs.org/docs/)

### Project Documentation
See `.claude/progress/` for detailed implementation summaries:
- Database population and seed data
- Dashboard visualization integration
- Login/signup implementation
- Material theme customization
- PropertyMall UI integration phases

## 👥 Contributors

<!-- Add contributor names and roles here -->

---

## 📄 License

[Specify license - e.g., MIT, Apache 2.0, Proprietary]

---

## 📞 Support

For issues, questions, or contributions:
- Create an issue in the repository
- Contact: [Add contact information]

---

**eMall Property Management System** - Building the future of commercial space management.
