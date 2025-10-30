# Database Management Guide

## Current Issue & Solution

### Problem
The admin user (`admin@emall.local`) is not in the database.

### Solution Steps

#### Step 1: Stop the Backend Server
```bash
# In the backend terminal, press Ctrl+C to stop the server
```

#### Step 2: Reset the Database
```bash
# Windows
cd emall\backend
reset-database.bat

# Linux/Mac
cd emall/backend
./reset-database.sh
```

This will:
1. Create a backup of the current database
2. Delete the existing database
3. The database will be recreated when you restart the backend

#### Step 3: Restart the Backend
```bash
cd emall/backend
./mvnw spring-boot:run
```

The database will be automatically created with all migrations, including the admin user.

---

## Database Information

**Location:** `emall/backend/data/emall-dev.sqlite`

**Admin Credentials:**
- Email: `admin@emall.local`
- Password: `test123`
- Password Hash: `$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq`

---

## Database Management Scripts

### 1. Backup Database

**Windows:**
```bash
cd emall\backend
backup-database.bat
```

**Manual Backup:**
```bash
cd emall/backend
cp data/emall-dev.sqlite data/emall-dev.sqlite.backup.$(date +%Y%m%d_%H%M%S)
```

**Location:** Backups are saved in `emall/backend/data/` with timestamp

### 2. Reset Database

**Windows:**
```bash
cd emall\backend
reset-database.bat
```

**Manual Reset:**
```bash
cd emall/backend
# Stop backend first (Ctrl+C)
rm data/emall-dev.sqlite
./mvnw spring-boot:run
```

### 3. Verify Database

**Check if database exists:**
```bash
cd emall/backend
ls -lh data/
```

**Expected output:**
```
emall-dev.sqlite              (current database)
emall-dev.sqlite.backup.*     (backup files)
```

---

## Database Schema Migrations

**Migration Files Location:** `emall/backend/src/main/resources/db/migration/sqlite/`

**Migrations:**
1. `V1__core_users_roles_org.sql` - Creates users, roles, organizations tables + admin user
2. `V2__space_types_and_spaces.sql` - Creates space types and business spaces tables
3. `V3__seed_sample_data.sql` - Seeds sample data (organizations, spaces, users)
4. `V4__fix_timestamps.sql` - Fixes timestamp columns
5. `V5__remove_user_roles_timestamps.sql` - Removes timestamps from user_roles
6. `V6__make_timestamps_nullable.sql` - Makes timestamps nullable

**Flyway** automatically runs migrations on startup.

---

## Manual Admin User Insertion

If the admin user is missing and you don't want to reset the database:

### Option 1: Using SQL Script (If sqlite3 is available)

```bash
cd emall/backend
sqlite3 data/emall-dev.sqlite < insert-admin-user.sql
```

### Option 2: Manual SQL Commands

Stop the backend, then use a SQLite browser tool or command:

```sql
-- Insert admin user
INSERT INTO users (first_name, last_name, email, password_hash, status, created_at, updated_at)
VALUES ('System', 'Admin', 'admin@emall.local',
        '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq',
        'ACTIVE', datetime('now'), datetime('now'));

-- Get the user ID
SELECT id FROM users WHERE email = 'admin@emall.local';

-- Assign ADMIN role (replace <user_id> with actual ID from above)
INSERT INTO user_roles (user_id, role_id)
SELECT <user_id>, id FROM roles WHERE code = 'ADMIN';
```

### Option 3: Use SQLite Browser (GUI)

1. Download **DB Browser for SQLite** from https://sqlitebrowser.org/
2. Open `emall/backend/data/emall-dev.sqlite`
3. Go to "Execute SQL" tab
4. Run the SQL from `insert-admin-user.sql`

---

## Troubleshooting

### Issue: "Database is locked"

**Cause:** Backend server is still running

**Solution:**
```bash
# Stop the backend server first (Ctrl+C in backend terminal)
# Then try the operation again
```

### Issue: "No such table: users"

**Cause:** Database not initialized or migrations not run

**Solution:**
```bash
cd emall/backend
rm data/emall-dev.sqlite  # Delete if exists
./mvnw spring-boot:run    # Will create new database with all migrations
```

### Issue: "Flyway migration failed"

**Cause:** Corrupted migration or database state

**Solution:**
```bash
# Reset database completely
cd emall/backend
backup-database.bat    # Create backup first
rm data/emall-dev.sqlite
./mvnw spring-boot:run
```

### Issue: "Admin user exists but can't login"

**Possible causes:**
1. Wrong email: Use `admin@emall.local` (not @emall.com)
2. Wrong password: Use `test123` (not admin123)
3. Password hash mismatch in database

**Verify in database:**
```sql
SELECT email, status FROM users WHERE email = 'admin@emall.local';
```

**Check backend logs** for authentication errors.

---

## Database Backup Strategy

### Automated Backups

The `reset-database.bat` script automatically creates backups before deletion.

### Manual Backups

**Before any risky operation:**
```bash
cd emall/backend
backup-database.bat
```

**Backup naming convention:**
```
emall-dev.sqlite.backup.YYYYMMDD_HHMMSS
```

**Example:**
```
emall-dev.sqlite.backup.20251030_090523
```

### Restore from Backup

```bash
cd emall/backend
# Stop backend first
cp data/emall-dev.sqlite.backup.YYYYMMDD_HHMMSS data/emall-dev.sqlite
./mvnw spring-boot:run
```

---

## Testing Database

### Verify Admin User Exists

**Start backend and check logs:**
```
Hibernate: select ... from users ... where u1_0.email=?
```

If this query returns a result, the user exists.

### Test Login

```bash
# Using curl
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@emall.local","password":"test123"}'
```

**Expected response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "id": 1,
      "email": "admin@emall.local",
      "firstName": "System",
      "lastName": "Admin",
      "roles": ["ADMIN"]
    }
  }
}
```

---

## Production Considerations

### MySQL Migration

For production, switch to MySQL:

1. **Update `application-prod.yml`:**
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/emall_db
    username: emall_user
    password: ${DB_PASSWORD}
  flyway:
    locations: classpath:db/migration/mysql
```

2. **Run migrations:**
```bash
./mvnw spring-boot:run -Dspring.profiles.active=prod
```

### Backup Schedule

**Production backup strategy:**
- Daily automated backups
- Keep 30 days of backups
- Weekly full backups
- Test restore procedure monthly

---

## Summary

**Quick Fix for Missing Admin User:**

```bash
# 1. Stop backend (Ctrl+C)
# 2. Reset database
cd emall\backend
reset-database.bat
# 3. Restart backend
./mvnw spring-boot:run
# 4. Login with admin@emall.local / test123
```

**Backup Before Any Changes:**
```bash
cd emall\backend
backup-database.bat
```

---

**Need Help?**
- Check backend logs for errors
- Verify database file exists: `emall/backend/data/emall-dev.sqlite`
- Ensure correct credentials: `admin@emall.local` / `test123`
