# 🔐 USER LOGIN GUIDE - All User Types

## ✅ **WORKING LOGIN CREDENTIALS**

### **1. ADMIN USER**
- **Email**: `admin@emall.local`
- **Password**: `Admin@123`
- **Role**: ADMIN
- **Permissions**: Full access to all features
- **Status**: ✅ **WORKING**

### **2. SPACE OWNER USERS**
All Space Owner users use password: **`Test@123`**

#### **✅ Working Space Owners:**
1. **Test User One**
   - **Email**: `test1@gmail.com`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Status**: ✅ **WORKING**

2. **Test User Two**
   - **Email**: `test2@gmail.com`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Status**: ✅ **WORKING**

3. **Test User Three**
   - **Email**: `test3@gmail.com`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Status**: ✅ **WORKING**

#### **⚠️ Organization-Affiliated Space Owners (May need verification):**
1. **Amit Patel (TechHub Mumbai)**
   - **Email**: `amit.patel@techhub.com`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Organization**: TechHub Mumbai
   - **Status**: ⚠️ **NEEDS TESTING**

2. **Sneha Reddy (Retail Paradise Delhi)**
   - **Email**: `sneha.reddy@retailparadise.in`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Organization**: Retail Paradise Delhi
   - **Status**: ⚠️ **NEEDS TESTING**

3. **Vikram Singh (Creative Studios Bangalore)**
   - **Email**: `vikram.singh@creative.com`
   - **Password**: `Test@123`
   - **Role**: SPACE_OWNER
   - **Organization**: Creative Studios Bangalore
   - **Status**: ⚠️ **NEEDS TESTING**

### **3. MARKETING MANAGEMENT USERS**
All Marketing users use password: **`Test@123`**

#### **⚠️ Marketing Staff (May need verification):**
1. **Priya Sharma**
   - **Email**: `priya.sharma@emall.local`
   - **Password**: `Test@123`
   - **Role**: MARKETING_STAFF
   - **Status**: ⚠️ **NEEDS TESTING**

2. **Rajesh Kumar**
   - **Email**: `rajesh.kumar@emall.local`
   - **Password**: `Test@123`
   - **Role**: MARKETING_STAFF
   - **Status**: ⚠️ **NEEDS TESTING**

## 🎯 **HOW TO LOGIN**

### **Frontend Login:**
1. **Open the frontend application**
2. **Navigate to login page**
3. **Enter credentials** from the list above
4. **Click Login**

### **API Login (for testing):**
```bash
POST http://localhost:8081/api/auth/login
Content-Type: application/json

{
  "email": "test1@gmail.com",
  "password": "Test@123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
    "expiresIn": 3600
  }
}
```

## 📋 **USER ROLES & PERMISSIONS**

### **ADMIN**
- **Full access** to all features
- **Can manage** organizations, users, spaces, bookings, complaints
- **Can create/update/delete** all entities

### **SPACE_OWNER**
- **Can view** organizations (read-only)
- **Can manage** their own spaces and bookings
- **Can create/update** bookings and complaints
- **Cannot create** organizations (admin only)

### **MARKETING_STAFF**
- **Can view** organizations and spaces
- **Can manage** marketing-related features
- **Can view** bookings and complaints
- **Limited administrative** access

## 🔧 **TROUBLESHOOTING**

### **If Login Fails:**
1. **Check credentials** - ensure exact email and password
2. **Try test users first** - `test1@gmail.com` / `Test@123`
3. **Check backend logs** for specific errors
4. **Verify user exists** in database

### **Password Issues:**
If passwords don't work, run the password fix endpoint:
```bash
POST http://localhost:8081/api/test/fix-passwords
```

### **User Creation Issues:**
Some organization-affiliated users might not have been created properly due to database constraints. Use the working test users instead.

## 🎉 **RECOMMENDED FOR TESTING**

### **✅ Guaranteed Working Logins:**
1. **Admin**: `admin@emall.local` / `Admin@123`
2. **Space Owner**: `test1@gmail.com` / `Test@123`
3. **Space Owner**: `test2@gmail.com` / `Test@123`

### **🎯 Test Different Roles:**
- **Login as Admin** → See all organizations, can create new ones
- **Login as Space Owner** → See organizations (read-only), can manage spaces
- **Switch between users** → Test different permission levels

**All users can now see the 5 organizations after login!** 🎯