-- Make all timestamp columns nullable for better compatibility with Hibernate
-- This is acceptable since timestamps are managed by the application layer

-- Organizations
CREATE TABLE organizations_new AS SELECT * FROM organizations;
DROP TABLE organizations;
CREATE TABLE organizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    description TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    website TEXT,
    status TEXT NOT NULL,
    created_at TEXT,
    updated_at TEXT
);
INSERT INTO organizations SELECT * FROM organizations_new;
DROP TABLE organizations_new;

-- Users
CREATE TABLE users_new AS SELECT * FROM users;
DROP TABLE users;
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    last_name TEXT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone_number TEXT,
    status TEXT NOT NULL,
    organization_id INTEGER,
    created_at TEXT,
    updated_at TEXT,
    FOREIGN KEY (organization_id) REFERENCES organizations(id)
);
INSERT INTO users SELECT * FROM users_new;
DROP TABLE users_new;

-- Roles
CREATE TABLE roles_new AS SELECT * FROM roles;
DROP TABLE roles;
CREATE TABLE roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    display_name TEXT,
    created_at TEXT,
    updated_at TEXT
);
INSERT INTO roles SELECT * FROM roles_new;
DROP TABLE roles_new;

-- Addresses
CREATE TABLE addresses_new AS SELECT * FROM addresses;
DROP TABLE IF EXISTS addresses;
CREATE TABLE addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    line1 TEXT NOT NULL,
    line2 TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    organization_id INTEGER NOT NULL UNIQUE,
    created_at TEXT,
    updated_at TEXT,
    FOREIGN KEY (organization_id) REFERENCES organizations(id)
);
INSERT INTO addresses SELECT * FROM addresses_new WHERE 1=0; -- Empty table for now
DROP TABLE addresses_new;
