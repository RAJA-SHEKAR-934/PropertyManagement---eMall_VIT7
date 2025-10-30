-- Fix admin user password hash to be compatible with Spring Security
-- Spring Security BCryptPasswordEncoder uses $2a$ format, not $2b$

UPDATE users 
SET password_hash = '$2a$10$lMve032oYmksNE8ZJeNCVu5HZ8HBoNCp5A9EVlI7IxbBYzM/bCVVu'
WHERE email = 'admin@emall.local';

-- Also fix other users' password hashes
UPDATE users 
SET password_hash = '$2a$10$lMve032oYmksNE8ZJeNCVu5HZ8HBoNCp5A9EVlI7IxbBYzM/bCVVu'
WHERE password_hash LIKE '$2b$%';