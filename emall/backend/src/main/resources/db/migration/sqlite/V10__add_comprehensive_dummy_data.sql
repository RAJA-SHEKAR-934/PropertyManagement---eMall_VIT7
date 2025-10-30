-- V10: Add Comprehensive Dummy Data for Testing
-- This migration adds realistic sample data for all tables

-- ============================================================================
-- CLEAR EXISTING DATA (except roles which are needed)
-- ============================================================================
DELETE FROM user_roles;
DELETE FROM users WHERE email != 'admin@emall.local';
DELETE FROM complaint_comments;
DELETE FROM complaints;
DELETE FROM payments;
DELETE FROM invoices;
DELETE FROM bookings;
DELETE FROM business_spaces;
DELETE FROM addresses;
DELETE FROM organizations WHERE id > 0;

-- ============================================================================
-- UPDATE ADMIN USER
-- ============================================================================
UPDATE users 
SET password_hash = '$2a$10$lMve032oYmksNE8ZJeNCVu5HZ8HBoNCp5A9EVlI7IxbBYzM/bCVVu',
    email = 'admin@emall.local',
    first_name = 'System',
    last_name = 'Admin'
WHERE email = 'admin@emall.local';

-- ============================================================================
-- ORGANIZATIONS
-- ============================================================================
INSERT INTO organizations (name, code, description, contact_email, contact_phone, website, status)
VALUES
    ('TechHub Mumbai', 'TECH_MUMBAI', 'Premium co-working and office spaces in Mumbai', 'contact@techhub-mumbai.com', '+91-22-12345678', 'https://techhub-mumbai.com', 'ACTIVE'),
    ('Retail Paradise Delhi', 'RETAIL_DELHI', 'Shopping complex with retail spaces', 'info@retailparadise.in', '+91-11-87654321', 'https://retailparadise.in', 'ACTIVE'),
    ('Creative Studios Bangalore', 'CREATIVE_BLR', 'Photography and media production studios', 'hello@creativestudios.com', '+91-80-11223344', 'https://creativestudios.com', 'ACTIVE'),
    ('Food Court Central', 'FOOD_CENTRAL', 'Food court and restaurant spaces', 'contact@foodcourtcentral.in', '+91-44-99887766', NULL, 'ACTIVE'),
    ('Business Plaza Chennai', 'BIZ_CHENNAI', 'Modern business center with premium facilities', 'info@bizplaza.com', '+91-44-55667788', 'https://bizplaza.com', 'ACTIVE');

-- ============================================================================
-- ADDRESSES (One per organization)
-- ============================================================================
INSERT INTO addresses (line1, line2, city, state, country, postal_code, organization_id)
SELECT 'Tower A, Business Park', 'Andheri East', 'Mumbai', 'Maharashtra', 'India', '400069', id FROM organizations WHERE code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Connaught Place', 'Block C', 'New Delhi', 'Delhi', 'India', '110001', id FROM organizations WHERE code = 'RETAIL_DELHI'
UNION ALL
SELECT 'MG Road', 'Whitefield', 'Bangalore', 'Karnataka', 'India', '560001', id FROM organizations WHERE code = 'CREATIVE_BLR'
UNION ALL
SELECT 'T Nagar', 'Main Road', 'Chennai', 'Tamil Nadu', 'India', '600017', id FROM organizations WHERE code = 'FOOD_CENTRAL'
UNION ALL
SELECT 'Anna Salai', 'Express Avenue', 'Chennai', 'Tamil Nadu', 'India', '600002', id FROM organizations WHERE code = 'BIZ_CHENNAI';

-- ============================================================================
-- USERS (Including requested test users)
-- ============================================================================
-- Password hash for 'Test@123': $2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm
INSERT INTO users (first_name, last_name, email, password_hash, phone_number, status, organization_id)
VALUES
    -- Regular test users as requested
    ('Test', 'User One', 'test1@gmail.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-11111', 'ACTIVE', NULL),
    ('Test', 'User Two', 'test2@gmail.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-22222', 'ACTIVE', NULL),
    ('Test', 'User Three', 'test3@gmail.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-33333', 'ACTIVE', NULL),
    
    -- Marketing Staff
    ('Priya', 'Sharma', 'priya.sharma@emall.local', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43210', 'ACTIVE', NULL),
    ('Rajesh', 'Kumar', 'rajesh.kumar@emall.local', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43211', 'ACTIVE', NULL),
    
    -- Space Owners
    ('Amit', 'Patel', 'amit.patel@techhub.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43212', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'TECH_MUMBAI')),
    ('Sneha', 'Reddy', 'sneha.reddy@retailparadise.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43213', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'RETAIL_DELHI')),
    ('Vikram', 'Singh', 'vikram.singh@creative.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43214', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'CREATIVE_BLR')),
    ('Anita', 'Verma', 'anita.verma@foodcourt.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43215', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'FOOD_CENTRAL')),
    ('Rahul', 'Mehta', 'rahul.mehta@bizplaza.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43216', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'BIZ_CHENNAI')),
    
    -- Additional regular users
    ('Kavita', 'Joshi', 'kavita.joshi@yahoo.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43217', 'ACTIVE', NULL),
    ('Suresh', 'Nair', 'suresh.nair@gmail.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43218', 'ACTIVE', NULL),
    ('Deepika', 'Gupta', 'deepika.gupta@outlook.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAPavc6qrwlnOXPIGKYLYjIEwJIm', '+91-98765-43219', 'ACTIVE', NULL);

-- ============================================================================
-- USER ROLES
-- ============================================================================
INSERT INTO user_roles (user_id, role_id)
-- Admin role for admin user
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'ADMIN'
WHERE u.email = 'admin@emall.local'
UNION ALL
-- Regular users get SPACE_OWNER role
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email IN ('test1@gmail.com', 'test2@gmail.com', 'test3@gmail.com', 'kavita.joshi@yahoo.com', 'suresh.nair@gmail.com', 'deepika.gupta@outlook.com')
UNION ALL
-- Marketing staff
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'MARKETING_STAFF'
WHERE u.email IN ('priya.sharma@emall.local', 'rajesh.kumar@emall.local')
UNION ALL
-- Space owners
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email IN ('amit.patel@techhub.com', 'sneha.reddy@retailparadise.in', 'vikram.singh@creative.com', 'anita.verma@foodcourt.in', 'rahul.mehta@bizplaza.com');

-- ============================================================================
-- BUSINESS SPACES (Properties)
-- ============================================================================
INSERT INTO business_spaces (name, space_type_id, organization_id, floor_area_sqft, status)
-- TechHub Mumbai spaces
SELECT 'Cabin A1 - Corner Office', st.id, o.id, 250.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Cabin A2 - Window View', st.id, o.id, 220.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Cabin A3 - Premium Suite', st.id, o.id, 300.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Conference Room - Board', st.id, o.id, 450.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Conference Room' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Conference Room - Meeting', st.id, o.id, 300.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Conference Room' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Event Hall - Main', st.id, o.id, 3000.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Event Hall' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Co-working Desk 1', st.id, o.id, 25.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Co-working Desk' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Co-working Desk 2', st.id, o.id, 25.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Co-working Desk' AND o.code = 'TECH_MUMBAI'
UNION ALL

-- Retail Paradise Delhi spaces
SELECT 'Shop 101 - Ground Floor', st.id, o.id, 600.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Retail Shop' AND o.code = 'RETAIL_DELHI'
UNION ALL
SELECT 'Shop 102 - Corner Unit', st.id, o.id, 800.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Retail Shop' AND o.code = 'RETAIL_DELHI'
UNION ALL
SELECT 'Shop 201 - First Floor', st.id, o.id, 500.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Retail Shop' AND o.code = 'RETAIL_DELHI'
UNION ALL
SELECT 'Shop 202 - Premium Location', st.id, o.id, 750.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Retail Shop' AND o.code = 'RETAIL_DELHI'
UNION ALL

-- Creative Studios Bangalore spaces
SELECT 'Studio A - Main', st.id, o.id, 1200.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Photography Studio' AND o.code = 'CREATIVE_BLR'
UNION ALL
SELECT 'Studio B - Green Screen', st.id, o.id, 900.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Photography Studio' AND o.code = 'CREATIVE_BLR'
UNION ALL
SELECT 'Studio C - Portrait', st.id, o.id, 600.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Photography Studio' AND o.code = 'CREATIVE_BLR'
UNION ALL

-- Food Court Central spaces
SELECT 'Food Stall F1 - North Wing', st.id, o.id, 150.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Food Stall' AND o.code = 'FOOD_CENTRAL'
UNION ALL
SELECT 'Food Stall F2 - Central', st.id, o.id, 200.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Food Stall' AND o.code = 'FOOD_CENTRAL'
UNION ALL
SELECT 'Food Stall F3 - South Wing', st.id, o.id, 150.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Food Stall' AND o.code = 'FOOD_CENTRAL'
UNION ALL
SELECT 'Food Stall F4 - Premium Corner', st.id, o.id, 250.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Food Stall' AND o.code = 'FOOD_CENTRAL'
UNION ALL

-- Business Plaza Chennai spaces
SELECT 'Executive Office 301', st.id, o.id, 400.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'BIZ_CHENNAI'
UNION ALL
SELECT 'Executive Office 302', st.id, o.id, 350.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'BIZ_CHENNAI'
UNION ALL
SELECT 'Conference Hall - Executive', st.id, o.id, 500.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Conference Room' AND o.code = 'BIZ_CHENNAI'
UNION ALL
SELECT 'Warehouse Unit W1', st.id, o.id, 2000.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Warehouse' AND o.code = 'BIZ_CHENNAI';

-- ============================================================================
-- BOOKINGS (Past, Current, and Future)
-- ============================================================================
INSERT INTO bookings (business_space_id, user_id, start_date, end_date, status, total_amount)
-- Past bookings (completed)
SELECT bs.id, u.id, DATE('now', '-30 days'), DATE('now', '-25 days'), 'COMPLETED', 25000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A1 - Corner Office' AND u.email = 'test1@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-20 days'), DATE('now', '-15 days'), 'COMPLETED', 50000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Meeting' AND u.email = 'test2@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-15 days'), DATE('now', '-10 days'), 'COMPLETED', 40000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Studio B - Green Screen' AND u.email = 'test3@gmail.com'
UNION ALL

-- Current bookings (confirmed, ongoing)
SELECT bs.id, u.id, DATE('now', '-5 days'), DATE('now', '+10 days'), 'CONFIRMED', 75000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A1 - Corner Office' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-3 days'), DATE('now', '+7 days'), 'CONFIRMED', 100000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Meeting' AND u.email = 'suresh.nair@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now'), DATE('now', '+30 days'), 'CONFIRMED', 450000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Shop 101 - Ground Floor' AND u.email = 'deepika.gupta@outlook.com'
UNION ALL
SELECT bs.id, u.id, DATE('now'), DATE('now', '+15 days'), 'CONFIRMED', 120000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Food Stall F1 - North Wing' AND u.email = 'test1@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-2 days'), DATE('now', '+20 days'), 'CONFIRMED', 160000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Food Stall F2 - Central' AND u.email = 'test2@gmail.com'
UNION ALL

-- Future bookings
SELECT bs.id, u.id, DATE('now', '+5 days'), DATE('now', '+10 days'), 'CONFIRMED', 50000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Board' AND u.email = 'test3@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '+15 days'), DATE('now', '+20 days'), 'CONFIRMED', 100000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Studio A - Main' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '+10 days'), DATE('now', '+25 days'), 'CONFIRMED', 200000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Executive Office 301' AND u.email = 'suresh.nair@gmail.com'
UNION ALL

-- Draft bookings (not confirmed yet)
SELECT bs.id, u.id, DATE('now', '+25 days'), DATE('now', '+28 days'), 'DRAFT', 30000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A2 - Window View' AND u.email = 'deepika.gupta@outlook.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '+30 days'), DATE('now', '+35 days'), 'DRAFT', 45000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Shop 102 - Corner Unit' AND u.email = 'test1@gmail.com';

-- ============================================================================
-- INVOICES
-- ============================================================================
INSERT INTO invoices (booking_id, invoice_number, issue_date, due_date, status, total_amount, balance_due)
SELECT b.id, 'INV-2025-' || SUBSTR('000' || b.id, -4), DATE('now', '-30 days'), DATE('now', '-20 days'), 'PAID', b.total_amount, 0.0
FROM bookings b WHERE b.status = 'COMPLETED' AND b.start_date = DATE('now', '-30 days')
UNION ALL
SELECT b.id, 'INV-2025-' || SUBSTR('000' || b.id, -4), DATE('now', '-20 days'), DATE('now', '-10 days'), 'PAID', b.total_amount, 0.0
FROM bookings b WHERE b.status = 'COMPLETED' AND b.start_date = DATE('now', '-20 days')
UNION ALL
SELECT b.id, 'INV-2025-' || SUBSTR('000' || b.id, -4), DATE('now', '-5 days'), DATE('now', '+5 days'), 'PENDING', b.total_amount, b.total_amount
FROM bookings b WHERE b.status = 'CONFIRMED' AND b.start_date = DATE('now', '-5 days')
UNION ALL
SELECT b.id, 'INV-2025-' || SUBSTR('000' || b.id, -4), DATE('now'), DATE('now', '+10 days'), 'PENDING', b.total_amount, b.total_amount
FROM bookings b WHERE b.status = 'CONFIRMED' AND b.start_date >= DATE('now') AND b.start_date < DATE('now', '+3 days');

-- ============================================================================
-- PAYMENTS
-- ============================================================================
INSERT INTO payments (invoice_id, payment_date, amount, method, reference)
SELECT i.id, DATE('now', '-25 days'), i.total_amount, 'UPI', 'UPI-' || SUBSTR('00000' || i.id, -6)
FROM invoices i WHERE i.status = 'PAID' AND i.issue_date = DATE('now', '-30 days')
UNION ALL
SELECT i.id, DATE('now', '-15 days'), i.total_amount, 'CARD', 'CARD-' || SUBSTR('00000' || i.id, -6)
FROM invoices i WHERE i.status = 'PAID' AND i.issue_date = DATE('now', '-20 days');

-- ============================================================================
-- COMPLAINTS / MAINTENANCE REQUESTS
-- ============================================================================
INSERT INTO complaints (organization_id, reported_by_id, title, description, status)
SELECT o.id, u.id, 'AC not working in Cabin A1', 'The air conditioning unit in Cabin A1 has stopped working. Temperature is too high for comfortable work.', 'OPEN'
FROM organizations o, users u
WHERE o.code = 'TECH_MUMBAI' AND u.email = 'test1@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Water leakage in Shop 101', 'There is water leakage from ceiling in Shop 101. Needs immediate attention to prevent damage.', 'IN_PROGRESS'
FROM organizations o, users u
WHERE o.code = 'RETAIL_DELHI' AND u.email = 'test2@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Broken light fixtures in Studio B', 'Multiple light fixtures in Studio B are not working properly. Affecting photo shoots quality.', 'RESOLVED'
FROM organizations o, users u
WHERE o.code = 'CREATIVE_BLR' AND u.email = 'test3@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Cleanliness issue in Food Court', 'Food stall F2 area needs better cleaning. Floors are slippery and unhygienic.', 'OPEN'
FROM organizations o, users u
WHERE o.code = 'FOOD_CENTRAL' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT o.id, u.id, 'WiFi connectivity issues', 'WiFi connection keeps dropping in Conference Room - Meeting. Very disruptive for meetings.', 'IN_PROGRESS'
FROM organizations o, users u
WHERE o.code = 'TECH_MUMBAI' AND u.email = 'suresh.nair@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Parking space request', 'Need additional parking space for Executive Office 301 clients during business hours.', 'CLOSED'
FROM organizations o, users u
WHERE o.code = 'BIZ_CHENNAI' AND u.email = 'deepika.gupta@outlook.com'
UNION ALL
SELECT o.id, u.id, 'Elevator maintenance needed', 'Elevator in Business Plaza is making strange noises and moving slowly.', 'OPEN'
FROM organizations o, users u
WHERE o.code = 'BIZ_CHENNAI' AND u.email = 'test1@gmail.com';

-- ============================================================================
-- COMPLAINT COMMENTS
-- ============================================================================
INSERT INTO complaint_comments (complaint_id, author_id, comment)
SELECT c.id, u.id, 'Our maintenance team will check this today and provide an update by evening.'
FROM complaints c, users u
WHERE c.title = 'AC not working in Cabin A1' AND u.email = 'priya.sharma@emall.local'
UNION ALL
SELECT c.id, u.id, 'Plumber has been dispatched. Expected fix time: 2 hours. Will update once completed.'
FROM complaints c, users u
WHERE c.title = 'Water leakage in Shop 101' AND u.email = 'rajesh.kumar@emall.local'
UNION ALL
SELECT c.id, u.id, 'All light fixtures have been replaced with LED lights. Please check and confirm if working properly.'
FROM complaints c, users u
WHERE c.title = 'Broken light fixtures in Studio B' AND u.email = 'priya.sharma@emall.local'
UNION ALL
SELECT c.id, u.id, 'Confirmed fixed. Lights are working perfectly now. Thank you for the quick response!'
FROM complaints c, users u
WHERE c.title = 'Broken light fixtures in Studio B' AND u.email = 'test3@gmail.com'
UNION ALL
SELECT c.id, u.id, 'IT team is investigating the WiFi issue. Router will be replaced if needed. ETA: 24 hours.'
FROM complaints c, users u
WHERE c.title = 'WiFi connectivity issues' AND u.email = 'rajesh.kumar@emall.local'
UNION ALL
SELECT c.id, u.id, 'Additional parking spaces have been allocated. Parking passes will be provided.'
FROM complaints c, users u
WHERE c.title = 'Parking space request' AND u.email = 'priya.sharma@emall.local';

-- ============================================================================
-- NOTIFICATIONS (Sample)
-- ============================================================================
INSERT INTO notifications (recipient_id, type, status, title, message, sent_at)
SELECT u.id, 'BOOKING_CONFIRMED', 'SENT', 'Booking Confirmed', 'Your booking for Cabin A1 - Corner Office has been confirmed for dates ' || DATE('now', '-5 days') || ' to ' || DATE('now', '+10 days'), DATETIME('now', '-5 days')
FROM users u WHERE u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT u.id, 'COMPLAINT_UPDATE', 'SENT', 'Complaint Update', 'Your complaint "Broken light fixtures in Studio B" has been resolved. Please check and confirm.', DATETIME('now', '-2 days')
FROM users u WHERE u.email = 'test3@gmail.com'
UNION ALL
SELECT u.id, 'PAYMENT_REMINDER', 'PENDING', 'Payment Due', 'Your invoice INV-2025-0004 is due for payment within 5 days. Please make payment to avoid late fees.', NULL
FROM users u WHERE u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT u.id, 'BOOKING_REMINDER', 'SENT', 'Booking Reminder', 'Your booking for Conference Room - Board starts in 3 days. Please confirm your requirements.', DATETIME('now', '-1 day')
FROM users u WHERE u.email = 'test3@gmail.com';