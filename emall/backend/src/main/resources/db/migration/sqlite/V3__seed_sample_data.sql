-- V3: Seed Sample Data for Property Management System
-- This migration adds realistic sample data for testing and demonstration

-- ============================================================================
-- ORGANIZATIONS
-- ============================================================================
INSERT OR IGNORE INTO organizations (name, code, description, contact_email, contact_phone, website, status)
VALUES
    ('TechHub Mumbai', 'TECH_MUMBAI', 'Premium co-working and office spaces in Mumbai', 'contact@techhub-mumbai.com', '+91-22-12345678', 'https://techhub-mumbai.com', 'ACTIVE'),
    ('Retail Paradise Delhi', 'RETAIL_DELHI', 'Shopping complex with retail spaces', 'info@retailparadise.in', '+91-11-87654321', 'https://retailparadise.in', 'ACTIVE'),
    ('Creative Studios Bangalore', 'CREATIVE_BLR', 'Photography and media production studios', 'hello@creativestudios.com', '+91-80-11223344', 'https://creativestudios.com', 'ACTIVE'),
    ('Food Court Central', 'FOOD_CENTRAL', 'Food court and restaurant spaces', 'contact@foodcourtcentral.in', '+91-44-99887766', NULL, 'ACTIVE');

-- ============================================================================
-- ADDRESSES (One per organization)
-- ============================================================================
INSERT OR IGNORE INTO addresses (line1, line2, city, state, country, postal_code, organization_id)
SELECT 'Tower A, Business Park', 'Andheri East', 'Mumbai', 'Maharashtra', 'India', '400069', id FROM organizations WHERE code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Connaught Place', 'Block C', 'New Delhi', 'Delhi', 'India', '110001', id FROM organizations WHERE code = 'RETAIL_DELHI'
UNION ALL
SELECT 'MG Road', 'Whitefield', 'Bangalore', 'Karnataka', 'India', '560001', id FROM organizations WHERE code = 'CREATIVE_BLR'
UNION ALL
SELECT 'T Nagar', 'Main Road', 'Chennai', 'Tamil Nadu', 'India', '600017', id FROM organizations WHERE code = 'FOOD_CENTRAL';

-- ============================================================================
-- USERS (Marketing Staff, Space Owners, Tenants)
-- ============================================================================
-- Password hash for all test users: "test123" (using bcrypt)
INSERT INTO users (first_name, last_name, email, password_hash, phone_number, status, organization_id)
SELECT 'Priya', 'Sharma', 'priya.sharma@emall.local', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43210', 'ACTIVE', NULL
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'priya.sharma@emall.local')
UNION ALL
SELECT 'Rajesh', 'Kumar', 'rajesh.kumar@emall.local', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43211', 'ACTIVE', NULL
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'rajesh.kumar@emall.local')
UNION ALL
SELECT 'Amit', 'Patel', 'amit.patel@techhub.com', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43212', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'TECH_MUMBAI')
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'amit.patel@techhub.com')
UNION ALL
SELECT 'Sneha', 'Reddy', 'sneha.reddy@retailparadise.in', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43213', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'RETAIL_DELHI')
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'sneha.reddy@retailparadise.in')
UNION ALL
SELECT 'Vikram', 'Singh', 'vikram.singh@creative.com', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43214', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'CREATIVE_BLR')
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'vikram.singh@creative.com')
UNION ALL
SELECT 'Anita', 'Verma', 'anita.verma@foodcourt.in', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43215', 'ACTIVE', (SELECT id FROM organizations WHERE code = 'FOOD_CENTRAL')
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'anita.verma@foodcourt.in')
UNION ALL
SELECT 'Rahul', 'Mehta', 'rahul.mehta@gmail.com', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43216', 'ACTIVE', NULL
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'rahul.mehta@gmail.com')
UNION ALL
SELECT 'Kavita', 'Joshi', 'kavita.joshi@yahoo.com', '$2b$12$1pur2WulXo9HrTFxATn4rOvAscHKC4cGtN23OE5mBdfh0dhmuCKyq', '+91-98765-43217', 'ACTIVE', NULL
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'kavita.joshi@yahoo.com');

-- ============================================================================
-- USER ROLES
-- ============================================================================
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'MARKETING_STAFF'
WHERE u.email = 'priya.sharma@emall.local'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'MARKETING_STAFF'
WHERE u.email = 'rajesh.kumar@emall.local'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'amit.patel@techhub.com'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'sneha.reddy@retailparadise.in'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'vikram.singh@creative.com'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'anita.verma@foodcourt.in'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'rahul.mehta@gmail.com'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id)
UNION ALL
SELECT u.id, r.id FROM users u JOIN roles r ON r.code = 'SPACE_OWNER'
WHERE u.email = 'kavita.joshi@yahoo.com'
  AND NOT EXISTS (SELECT 1 FROM user_roles ur WHERE ur.user_id = u.id AND ur.role_id = r.id);

-- ============================================================================
-- SPACE TYPES
-- ============================================================================
INSERT OR IGNORE INTO space_types (name, description)
VALUES
    ('Office Cabin', 'Private office space for 2-4 people'),
    ('Conference Room', 'Meeting room with AV equipment'),
    ('Retail Shop', 'Retail space for shops and boutiques'),
    ('Food Stall', 'Food court stall space'),
    ('Photography Studio', 'Professional photography studio'),
    ('Event Hall', 'Large hall for events and exhibitions'),
    ('Co-working Desk', 'Hot desk in co-working space'),
    ('Warehouse', 'Storage and warehouse space');

-- ============================================================================
-- BUSINESS SPACES (Properties)
-- ============================================================================
INSERT INTO business_spaces (name, space_type_id, organization_id, floor_area_sqft, status)
SELECT 'Cabin A1 - Corner Office', st.id, o.id, 250.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Office Cabin' AND o.code = 'TECH_MUMBAI'
UNION ALL
SELECT 'Cabin A2 - Window View', st.id, o.id, 220.0, 'AVAILABLE'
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
SELECT 'Studio A - Main', st.id, o.id, 1200.0, 'AVAILABLE'
FROM space_types st, organizations o
WHERE st.name = 'Photography Studio' AND o.code = 'CREATIVE_BLR'
UNION ALL
SELECT 'Studio B - Green Screen', st.id, o.id, 900.0, 'OCCUPIED'
FROM space_types st, organizations o
WHERE st.name = 'Photography Studio' AND o.code = 'CREATIVE_BLR'
UNION ALL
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
WHERE st.name = 'Co-working Desk' AND o.code = 'TECH_MUMBAI';

-- ============================================================================
-- DAY TYPES (for pricing)
-- ============================================================================
INSERT OR IGNORE INTO day_types (code, description)
VALUES
    ('WEEKDAY', 'Monday to Friday'),
    ('WEEKEND', 'Saturday and Sunday'),
    ('HOLIDAY', 'Public holidays');

-- ============================================================================
-- RATE CARDS (Pricing)
-- ============================================================================
INSERT INTO rate_cards (space_type_id, day_type_id, rate_unit, currency, base_rate)
SELECT st.id, dt.id, 'DAY', 'INR', 5000.0
FROM space_types st, day_types dt
WHERE st.name = 'Office Cabin' AND dt.code = 'WEEKDAY'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 4000.0
FROM space_types st, day_types dt
WHERE st.name = 'Office Cabin' AND dt.code = 'WEEKEND'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 10000.0
FROM space_types st, day_types dt
WHERE st.name = 'Conference Room' AND dt.code = 'WEEKDAY'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 8000.0
FROM space_types st, day_types dt
WHERE st.name = 'Conference Room' AND dt.code = 'WEEKEND'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 15000.0
FROM space_types st, day_types dt
WHERE st.name = 'Retail Shop' AND dt.code = 'WEEKDAY'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 20000.0
FROM space_types st, day_types dt
WHERE st.name = 'Photography Studio' AND dt.code = 'WEEKDAY'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 8000.0
FROM space_types st, day_types dt
WHERE st.name = 'Food Stall' AND dt.code = 'WEEKDAY'
UNION ALL
SELECT st.id, dt.id, 'DAY', 'INR', 50000.0
FROM space_types st, day_types dt
WHERE st.name = 'Event Hall' AND dt.code = 'WEEKDAY';

-- ============================================================================
-- BOOKINGS (Past, Current, and Future)
-- ============================================================================
-- Past bookings (completed)
INSERT INTO bookings (business_space_id, user_id, start_date, end_date, status, total_amount)
SELECT bs.id, u.id, DATE('now', '-30 days'), DATE('now', '-25 days'), 'COMPLETED', 25000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A1 - Corner Office' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-20 days'), DATE('now', '-15 days'), 'COMPLETED', 50000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Meeting' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-15 days'), DATE('now', '-10 days'), 'COMPLETED', 40000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Studio B - Green Screen' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
-- Current bookings (confirmed, ongoing)
SELECT bs.id, u.id, DATE('now', '-5 days'), DATE('now', '+10 days'), 'CONFIRMED', 75000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A1 - Corner Office' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-3 days'), DATE('now', '+7 days'), 'CONFIRMED', 100000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Meeting' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT bs.id, u.id, DATE('now'), DATE('now', '+30 days'), 'CONFIRMED', 450000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Shop 101 - Ground Floor' AND u.email = 'amit.patel@techhub.com'
UNION ALL
SELECT bs.id, u.id, DATE('now'), DATE('now', '+15 days'), 'CONFIRMED', 120000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Food Stall F1 - North Wing' AND u.email = 'sneha.reddy@retailparadise.in'
UNION ALL
SELECT bs.id, u.id, DATE('now', '-2 days'), DATE('now', '+20 days'), 'CONFIRMED', 160000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Food Stall F2 - Central' AND u.email = 'vikram.singh@creative.com'
UNION ALL
-- Future bookings
SELECT bs.id, u.id, DATE('now', '+5 days'), DATE('now', '+10 days'), 'CONFIRMED', 50000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Conference Room - Board' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT bs.id, u.id, DATE('now', '+15 days'), DATE('now', '+20 days'), 'CONFIRMED', 100000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Studio A - Main' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
-- Draft bookings (not confirmed yet)
SELECT bs.id, u.id, DATE('now', '+25 days'), DATE('now', '+28 days'), 'DRAFT', 30000.0
FROM business_spaces bs, users u
WHERE bs.name = 'Cabin A2 - Window View' AND u.email = 'rahul.mehta@gmail.com';

-- ============================================================================
-- INVOICES
-- ============================================================================
INSERT INTO invoices (booking_id, invoice_number, issue_date, due_date, status, total_amount, balance_due)
SELECT id, 'INV-2025-' || SUBSTR('000' || id, -4), DATE('now', '-30 days'), DATE('now', '-20 days'), 'PAID', total_amount, 0.0
FROM bookings WHERE status = 'COMPLETED' AND start_date = DATE('now', '-30 days')
UNION ALL
SELECT id, 'INV-2025-' || SUBSTR('000' || id, -4), DATE('now', '-20 days'), DATE('now', '-10 days'), 'PAID', total_amount, 0.0
FROM bookings WHERE status = 'COMPLETED' AND start_date = DATE('now', '-20 days')
UNION ALL
SELECT id, 'INV-2025-' || SUBSTR('000' || id, -4), DATE('now', '-5 days'), DATE('now', '+5 days'), 'PENDING', total_amount, total_amount
FROM bookings WHERE status = 'CONFIRMED' AND start_date = DATE('now', '-5 days')
UNION ALL
SELECT id, 'INV-2025-' || SUBSTR('000' || id, -4), DATE('now'), DATE('now', '+10 days'), 'PENDING', total_amount, total_amount
FROM bookings WHERE status = 'CONFIRMED' AND start_date >= DATE('now') AND start_date < DATE('now', '+3 days');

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
SELECT o.id, u.id, 'AC not working in Cabin A1', 'The air conditioning unit in Cabin A1 has stopped working. Temperature is too high.', 'OPEN'
FROM organizations o, users u
WHERE o.code = 'TECH_MUMBAI' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Water leakage in Shop 101', 'There is water leakage from ceiling in Shop 101. Needs immediate attention.', 'IN_PROGRESS'
FROM organizations o, users u
WHERE o.code = 'RETAIL_DELHI' AND u.email = 'amit.patel@techhub.com'
UNION ALL
SELECT o.id, u.id, 'Broken light fixtures in Studio B', 'Multiple light fixtures in Studio B are not working properly. Affecting photo shoots.', 'RESOLVED'
FROM organizations o, users u
WHERE o.code = 'CREATIVE_BLR' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT o.id, u.id, 'Cleanliness issue in Food Court', 'Food stall F2 area needs better cleaning. Floors are slippery.', 'OPEN'
FROM organizations o, users u
WHERE o.code = 'FOOD_CENTRAL' AND u.email = 'vikram.singh@creative.com'
UNION ALL
SELECT o.id, u.id, 'WiFi connectivity issues', 'WiFi connection keeps dropping in Conference Room - Meeting. Very disruptive.', 'IN_PROGRESS'
FROM organizations o, users u
WHERE o.code = 'TECH_MUMBAI' AND u.email = 'kavita.joshi@yahoo.com'
UNION ALL
SELECT o.id, u.id, 'Parking space request', 'Need additional parking space for Shop 101 customers during weekends.', 'CLOSED'
FROM organizations o, users u
WHERE o.code = 'RETAIL_DELHI' AND u.email = 'amit.patel@techhub.com';

-- ============================================================================
-- COMPLAINT COMMENTS
-- ============================================================================
INSERT INTO complaint_comments (complaint_id, author_id, comment)
SELECT c.id, u.id, 'Our maintenance team will check this today and provide an update.'
FROM complaints c, users u
WHERE c.title = 'AC not working in Cabin A1' AND u.email = 'priya.sharma@emall.local'
UNION ALL
SELECT c.id, u.id, 'Plumber has been dispatched. Expected fix time: 2 hours.'
FROM complaints c, users u
WHERE c.title = 'Water leakage in Shop 101' AND u.email = 'rajesh.kumar@emall.local'
UNION ALL
SELECT c.id, u.id, 'All light fixtures have been replaced. Please check and confirm.'
FROM complaints c, users u
WHERE c.title = 'Broken light fixtures in Studio B' AND u.email = 'priya.sharma@emall.local'
UNION ALL
SELECT c.id, u.id, 'Confirmed fixed. Lights are working perfectly now. Thank you!'
FROM complaints c, users u
WHERE c.title = 'Broken light fixtures in Studio B' AND u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT c.id, u.id, 'IT team is investigating the WiFi issue. Router will be replaced if needed.'
FROM complaints c, users u
WHERE c.title = 'WiFi connectivity issues' AND u.email = 'rajesh.kumar@emall.local';

-- ============================================================================
-- PUBLIC HOLIDAYS (2025)
-- ============================================================================
INSERT OR IGNORE INTO public_holidays (date, name)
VALUES
    ('2025-01-26', 'Republic Day'),
    ('2025-03-14', 'Holi'),
    ('2025-04-10', 'Eid-ul-Fitr'),
    ('2025-04-14', 'Ambedkar Jayanti'),
    ('2025-08-15', 'Independence Day'),
    ('2025-10-02', 'Gandhi Jayanti'),
    ('2025-10-24', 'Diwali'),
    ('2025-12-25', 'Christmas');

-- ============================================================================
-- NOTIFICATIONS (Sample)
-- ============================================================================
INSERT INTO notifications (recipient_id, type, status, title, message, sent_at)
SELECT u.id, 'BOOKING_CONFIRMED', 'SENT', 'Booking Confirmed', 'Your booking for Cabin A1 has been confirmed for dates ' || DATE('now', '-5 days') || ' to ' || DATE('now', '+10 days'), DATETIME('now', '-5 days')
FROM users u WHERE u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT u.id, 'COMPLAINT_UPDATE', 'SENT', 'Complaint Update', 'Your complaint "Broken light fixtures in Studio B" has been resolved.', DATETIME('now', '-2 days')
FROM users u WHERE u.email = 'rahul.mehta@gmail.com'
UNION ALL
SELECT u.id, 'PAYMENT_REMINDER', 'PENDING', 'Payment Due', 'Your invoice INV-2025-0004 is due for payment within 5 days.', NULL
FROM users u WHERE u.email = 'rahul.mehta@gmail.com';
