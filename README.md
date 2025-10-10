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

## 🚀 Setup Instructions

### Prerequisites
- **Java**: JDK 17 or higher
- **Node.js**: v18 or higher
- **Maven**: 3.9+ (or use included mvnw)
- **npm**: 9+ (comes with Node.js)

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd emall/backend
   ```

2. **Run with Maven** (auto-downloads dependencies):
   ```bash
   ./mvnw spring-boot:run
   ```

   Or on Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

3. **Verify backend is running**:
   - API: http://localhost:8081
   - Health Check: http://localhost:8081/actuator/health

4. **Database Migration**:
   - Flyway automatically applies migrations on startup
   - SQLite database created at: `emall/backend/data/emall-dev.sqlite`
   - Migrations located in: `src/main/resources/db/migration/sqlite/`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd emall/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

   Or explicitly:
   ```bash
   ng serve
   ```

4. **Access application**:
   - Frontend: http://localhost:4200
   - Auto-opens in browser

5. **Build for production**:
   ```bash
   npm run build
   ```

   Output: `emall/frontend/dist/frontend/`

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

## 🌐 Developer Notes

### API Configuration
- **Base URL**: `http://localhost:8081/api`
- **Authentication Endpoint**: `/auth/login`, `/auth/register`
- **Protected Endpoints**: Require `Authorization: Bearer <token>` header
- **CORS**: Enabled for `http://localhost:4200`

### Frontend Configuration
- **Dev Server**: http://localhost:4200
- **API Proxy**: Configured in `proxy.conf.json` (if applicable)
- **Environment**: `src/environments/environment.ts`

### Database
- **Development**: SQLite (file-based, `./data/emall-dev.sqlite`)
- **Production**: MySQL (configure in `application.yml`)
- **Seed Data**:
  - 4 Organizations
  - 9 Users (1 admin, 2 marketing, 6 space owners)
  - 15 Business Spaces
  - 12 Bookings
  - 6 Complaints
  - Sample invoices, payments, rate cards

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

### Authentication
- `POST /api/auth/login` - User login (returns JWT)
- `POST /api/auth/register` - User registration (if enabled)
- `POST /api/auth/logout` - User logout

### Dashboard
- `GET /api/dashboard/stats` - Dashboard statistics and KPIs

### Users
- `GET /api/users` - List all users (ADMIN only)
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user (ADMIN only)
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user (ADMIN only)

### Organizations
- `GET /api/organizations` - List organizations
- `GET /api/organizations/{id}` - Get organization
- `POST /api/organizations` - Create organization (ADMIN)
- `PUT /api/organizations/{id}` - Update organization
- `DELETE /api/organizations/{id}` - Delete organization (ADMIN)

### Spaces & Bookings
- Space management endpoints
- Booking CRUD operations
- Availability checking
- Rate calculation

### Complaints
- Complaint submission
- Status updates
- Comment system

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
