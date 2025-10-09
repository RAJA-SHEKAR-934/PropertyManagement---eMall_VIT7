# eMall Property Management - Login Credentials

## Default User Accounts

The system comes with pre-configured user accounts for testing and initial setup.

### 🔑 **Admin Account (Full Access)**
- **Email**: `admin@emall.local`
- **Password**: `Admin@123`
- **Roles**: ADMIN
- **Access**: Full system access (Dashboard, Calendar, Reports, Users, Organizations)

---

## 🌐 **System Access Information**

### **Frontend Application**
- **URL**: http://localhost:4200
- **Login Page**: Automatically redirects to login if not authenticated

### **Backend API**
- **URL**: http://localhost:8081
- **Health Check**: http://localhost:8081/actuator/health
- **API Base**: http://localhost:8081/api

---

## 🧪 **Testing the Login**

### Step 1: Open the Application
1. Make sure both backend and frontend are running
2. Open your browser and go to: http://localhost:4200
3. You should see the login page

### Step 2: Login with Admin Account
1. **Email**: Enter `admin@emall.local`
2. **Password**: Enter `Admin@123`
3. Click "Login" button

### Step 3: Verify Successful Login
After successful login, you should:
- Be redirected to the dashboard
- See the navigation menu with all options:
  - Dashboard
  - Calendar
  - Reports
  - Users
  - Organizations
- See "System Admin" in the top-right corner with logout option

---

## 🔧 **Troubleshooting Login Issues**

### Issue 1: "Invalid credentials" error
**Possible Causes:**
- Incorrect email or password
- Backend not running
- Database not initialized

**Solutions:**
1. Double-check the credentials: `admin@emall.local` / `Admin@123`
2. Ensure backend is running on port 8081
3. Check browser console for network errors

### Issue 2: Login page doesn't load
**Possible Causes:**
- Frontend not running
- Port 4200 not accessible

**Solutions:**
1. Ensure frontend is running: `npx ng serve --port 4200`
2. Check if http://localhost:4200 is accessible
3. Clear browser cache and try again

### Issue 3: "Network Error" or API not reachable
**Possible Causes:**
- Backend not running
- Wrong API URL configuration
- CORS issues

**Solutions:**
1. Ensure backend is running on port 8081
2. Test backend health: http://localhost:8081/actuator/health
3. Check browser network tab for failed requests

---

## 🛠 **Creating Additional Users**

If you need to create additional test users, you can use the API directly:

### Method 1: Using the Admin Interface (Recommended)
1. Login as admin using the credentials above
2. Navigate to "Users" in the menu
3. Click "Add User" or similar button
4. Fill in the user details and assign roles

### Method 2: Using API Directly (Advanced)
```bash
# First, login to get a JWT token
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@emall.local",
    "password": "Admin@123"
  }'

# Use the returned token to create a new user
curl -X POST http://localhost:8081/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@emall.local",
    "password": "Test@123",
    "roles": ["MARKETING_STAFF"]
  }'
```

---

## 📋 **User Role Permissions**

### ADMIN Role
- **Access**: All modules and features
- **Permissions**: 
  - Dashboard ✅
  - Calendar ✅
  - Reports ✅
  - Users ✅
  - Organizations ✅

### MARKETING_STAFF Role
- **Access**: Limited to operational features
- **Permissions**:
  - Dashboard ✅
  - Calendar ✅
  - Reports ✅
  - Users ❌
  - Organizations ❌

### SPACE_OWNER Role
- **Access**: Basic features only
- **Permissions**:
  - Dashboard ✅
  - Calendar ✅
  - Reports ❌
  - Users ❌
  - Organizations ❌

---

## 🔍 **Verifying Database Setup**

If login still doesn't work, you can verify the database setup:

### Check Database File
The SQLite database should be located at:
```
emall/backend/data/emall-dev.sqlite
```

### Verify User Exists (Advanced)
If you have SQLite tools installed:
```bash
# Navigate to backend directory
cd emall/backend

# Open SQLite database
sqlite3 data/emall-dev.sqlite

# Check if admin user exists
SELECT id, email, first_name, last_name, status FROM users WHERE email = 'admin@emall.local';

# Check user roles
SELECT u.email, r.code, r.display_name 
FROM users u 
JOIN user_roles ur ON u.id = ur.user_id 
JOIN roles r ON ur.role_id = r.id 
WHERE u.email = 'admin@emall.local';

# Exit SQLite
.quit
```

---

## 🎯 **Quick Test Checklist**

- [ ] Backend running on http://localhost:8081
- [ ] Frontend running on http://localhost:4200
- [ ] Database file exists: `emall/backend/data/emall-dev.sqlite`
- [ ] Login page loads at http://localhost:4200
- [ ] Can login with `admin@emall.local` / `Admin@123`
- [ ] Dashboard loads after login
- [ ] Navigation menu shows all admin options
- [ ] Can access Calendar module
- [ ] Can access Reports module

---

## 📞 **Need Help?**

If you're still having issues:

1. **Check the browser console** (F12) for JavaScript errors
2. **Check the network tab** for failed API requests
3. **Verify both services are running** in your terminals
4. **Try a different browser** to rule out cache issues
5. **Restart both backend and frontend** services

The credentials are definitely: **admin@emall.local** / **Admin@123**

This is confirmed by the test file and should work with the current database setup.