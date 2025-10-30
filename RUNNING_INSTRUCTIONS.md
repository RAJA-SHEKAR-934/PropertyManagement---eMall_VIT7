# Running Instructions for eMall Property Management System

## Prerequisites

Before running the application, ensure you have:

- ✅ **Java 17** or higher installed
- ✅ **Node.js 18+** and **npm 9+** installed
- ✅ **Git** (already have the code)

## Quick Verification

```bash
# Check Java version
java -version

# Check Node and npm versions
node -v
npm -v
```

---

## Step 1: Start the Backend Server

### Option A: Using Maven Wrapper (Recommended)

```bash
# Navigate to backend directory
cd emall/backend

# Run the Spring Boot application
./mvnw spring-boot:run
```

### Option B: Using Java directly

```bash
# Navigate to backend directory
cd emall/backend

# Build the project
./mvnw clean package -DskipTests

# Run the JAR
java -jar target/emall-backend-0.0.1-SNAPSHOT.jar
```

### Expected Output:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.5.5)

...
Started EmallBackendApplication in X.XXX seconds
```

**Backend will run on:** `http://localhost:8081`

### Verify Backend is Running:

```bash
# Test health endpoint (open in browser or use curl)
curl http://localhost:8081/api/auth/health

# Or simply open in browser:
# http://localhost:8081
```

---

## Step 2: Start the Frontend Server

**Important:** Keep the backend running in one terminal, open a new terminal for frontend.

### Install Dependencies (First Time Only)

```bash
# Navigate to frontend directory
cd emall/frontend

# Install all npm packages
npm install
```

### Start Development Server

```bash
# Make sure you're in emall/frontend directory
cd emall/frontend

# Start Angular dev server
npm start
```

**Alternative command:**
```bash
ng serve
```

### Expected Output:
```
✔ Browser application bundle generation complete.

Initial Chunk Files   | Names         |  Raw Size
main.js               | main          |   2.5 MB
...

✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

**Frontend will run on:** `http://localhost:4200`

### Automatic Browser Opening:

Angular will automatically open your default browser to `http://localhost:4200`

---

## Step 3: Login and Test

### Default Admin Credentials:

```
Email:    admin@emall.local
Password: test123
```

### Test Flow:

1. **Login Page** (`http://localhost:4200/login`)
   - Enter admin credentials
   - Click "Sign In"

2. **Dashboard** (`http://localhost:4200/dashboard`)
   - Should see statistics cards
   - Recent activities
   - Quick actions

3. **Test Each Module:**

   **Users** (`http://localhost:4200/users`)
   - View user list
   - Click "Add User" button
   - Fill form and create a new user
   - Edit an existing user

   **Organizations** (`http://localhost:4200/orgs`)
   - View organization list
   - Add new organization
   - Edit existing organization

   **Spaces** (`http://localhost:4200/spaces`) 🆕
   - View spaces list
   - Add new space
   - Edit space details
   - Check status badges (Available/Occupied/Maintenance)

   **Bookings** (`http://localhost:4200/bookings`) 🆕
   - View bookings list
   - Create new booking
   - Select dates using date picker
   - Check status workflow (Draft→Confirmed→Completed)

   **Complaints** (`http://localhost:4200/complaints`) 🆕
   - View complaints list
   - Submit new complaint
   - Watch character counters (160 for title, 1000 for description)
   - Update complaint status

   **Calendar** (`http://localhost:4200/calendar`) 🆕
   - See bookings displayed on calendar
   - Switch views (Month/Week/Day)
   - Click on booking to see details
   - Notice color coding by status

   **Reports** (`http://localhost:4200/reports`) 🆕
   - View Occupancy Report (space utilization)
   - View Revenue Report (earnings over time)
   - View Maintenance Report (complaints analysis)
   - View User Activity Report (engagement metrics)
   - Change date ranges to see different data

---

## Step 4: Stop the Servers

### Stop Frontend:
```bash
# In the frontend terminal, press:
Ctrl + C
```

### Stop Backend:
```bash
# In the backend terminal, press:
Ctrl + C
```

---

## Troubleshooting

### Backend Issues

**Issue 1: Port 8081 already in use**
```bash
# Windows - Find and kill process on port 8081
netstat -ano | findstr :8081
taskkill /PID <PID_NUMBER> /F

# Linux/Mac
lsof -ti:8081 | xargs kill -9
```

**Issue 2: Database locked**
```bash
# Delete the SQLite database and restart
cd emall/backend
rm data/emall-dev.sqlite
./mvnw spring-boot:run
# Database will be recreated with fresh data
```

**Issue 3: Compilation errors**
```bash
cd emall/backend
./mvnw clean compile
# Check for any errors in the output
```

### Frontend Issues

**Issue 1: Port 4200 already in use**
```bash
# Kill process on port 4200
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID_NUMBER> /F

# Linux/Mac
lsof -ti:4200 | xargs kill -9

# Or use different port
ng serve --port 4201
```

**Issue 2: Module not found errors**
```bash
# Clear node_modules and reinstall
cd emall/frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

**Issue 3: API connection refused**
- Make sure backend is running first
- Check `environment.ts` has correct API URL: `http://localhost:8081`
- Check browser console for CORS errors

**Issue 4: Login not working**
- Open browser DevTools (F12)
- Go to Network tab
- Try logging in
- Check if `/api/auth/login` request succeeds
- Verify response has token

---

## Testing Checklist

### ✅ Authentication & Authorization
- [ ] Login with admin@emall.local
- [ ] Dashboard loads successfully
- [ ] Logout works
- [ ] Can't access protected routes without login

### ✅ Users Management
- [ ] View users list
- [ ] Create new user
- [ ] Edit existing user
- [ ] Role assignment works

### ✅ Organizations
- [ ] View organizations list
- [ ] Add new organization
- [ ] Edit organization

### ✅ Spaces Management (NEW)
- [ ] View spaces list
- [ ] Add new space
- [ ] Edit space
- [ ] Status updates work

### ✅ Bookings System (NEW)
- [ ] View bookings list
- [ ] Create booking with date picker
- [ ] Edit booking
- [ ] Status workflow works

### ✅ Complaints (NEW)
- [ ] View complaints list
- [ ] Submit complaint
- [ ] Character counters work
- [ ] Update status
- [ ] Edit complaint

### ✅ Calendar (NEW)
- [ ] Bookings display on calendar
- [ ] Color coding by status
- [ ] Switch between Month/Week/Day views
- [ ] Click booking shows details

### ✅ Reports (NEW)
- [ ] Occupancy report loads
- [ ] Revenue report loads
- [ ] Maintenance report loads
- [ ] User activity report loads
- [ ] Charts display correctly
- [ ] Date range filter works

### ✅ UI/UX
- [ ] Sidebar navigation works
- [ ] All new menu items appear
- [ ] Role-based visibility (Spaces only for ADMIN/MARKETING_STAFF)
- [ ] Responsive design works
- [ ] Loading states show
- [ ] Empty states display correctly

---

## Quick Commands Summary

```bash
# Terminal 1 - Backend
cd emall/backend
./mvnw spring-boot:run

# Terminal 2 - Frontend (in new terminal)
cd emall/frontend
npm install  # first time only
npm start

# Open browser
# http://localhost:4200

# Login
# Email: admin@emall.local
# Password: test123
```

---

## Database Information

**Location:** `emall/backend/data/emall-dev.sqlite`

**Pre-loaded Data:**
- 1 Admin user
- 5+ Organizations
- 6+ Space types
- 10+ Business spaces
- Sample bookings
- Sample complaints

**Reset Database:**
```bash
cd emall/backend
rm data/emall-dev.sqlite
./mvnw spring-boot:run
# Database recreated with seed data
```

---

## Browser DevTools Tips

### Check API Calls:
1. Press `F12` to open DevTools
2. Go to **Network** tab
3. Filter by **Fetch/XHR**
4. Perform action (e.g., load users)
5. Click on request to see:
   - Request URL
   - Request headers (check JWT token)
   - Response data

### Check Console Errors:
1. Press `F12`
2. Go to **Console** tab
3. Look for any red error messages

### Check Application State:
1. Press `F12`
2. Go to **Application** tab
3. **Local Storage** → see stored JWT token
4. **Session Storage** → check user session

---

## Performance Notes

- **Backend startup:** ~10-15 seconds
- **Frontend startup:** ~20-30 seconds (first time with npm install)
- **Hot reload:** Changes in frontend reflect automatically
- **Backend changes:** Require server restart

---

## Support

If you encounter any issues:

1. **Check logs:**
   - Backend: Terminal output
   - Frontend: Browser console (F12)

2. **Verify both servers running:**
   - Backend: http://localhost:8081
   - Frontend: http://localhost:4200

3. **Common fixes:**
   - Restart backend server
   - Clear browser cache (Ctrl+Shift+Delete)
   - Delete and reinstall node_modules
   - Check Java/Node versions

---

**Ready to test!** 🚀

Follow the commands above and explore all the new features implemented in Phase 3.
