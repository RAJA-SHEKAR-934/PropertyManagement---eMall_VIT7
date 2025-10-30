-- ============================================================================
-- eMall - Insert Admin User
-- ============================================================================
-- This script inserts the admin user if it doesn't exist
-- Email: admin@emall.local
-- Password: test123 (BCrypt hash)
-- ============================================================================

-- Insert admin user if not exists
INSERT INTO users (first_name, last_name, email, password_hash, status, created_at, updated_at)
SELECT 'System', 'Admin', 'admin@emall.local',
       '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq',
       'ACTIVE',
       datetime('now'),
       datetime('now')
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@emall.local');

-- Assign ADMIN role to admin user
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u
JOIN roles r ON r.code = 'ADMIN'
WHERE u.email = 'admin@emall.local'
  AND NOT EXISTS (
      SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id
  );

-- Verify insertion
SELECT 'Admin user verification:' as message;
SELECT u.id, u.first_name, u.last_name, u.email, u.status, r.code as role
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
WHERE u.email = 'admin@emall.local';
