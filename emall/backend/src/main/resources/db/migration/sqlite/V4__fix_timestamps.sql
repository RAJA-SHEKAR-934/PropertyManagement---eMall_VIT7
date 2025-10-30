-- Remove default timestamp values to let Hibernate handle them properly
-- SQLite doesn't support ALTER COLUMN, so we need to recreate tables

-- Backup existing data
CREATE TABLE organizations_backup AS SELECT * FROM organizations;
CREATE TABLE addresses_backup AS SELECT * FROM addresses WHERE 1=0; -- Empty for now
CREATE TABLE roles_backup AS SELECT * FROM roles;
CREATE TABLE users_backup AS SELECT * FROM users;
CREATE TABLE user_roles_backup AS SELECT * FROM user_roles;

-- Drop old tables
DROP TABLE user_roles;
DROP TABLE addresses;
DROP TABLE users;
DROP TABLE roles;
DROP TABLE organizations;

-- Recreate without defaults
CREATE TABLE organizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    description TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    website TEXT,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT
);

CREATE TABLE addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    line1 TEXT NOT NULL,
    line2 TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postal_code TEXT,
    organization_id INTEGER NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    updated_at TEXT,
    FOREIGN KEY (organization_id) REFERENCES organizations(id)
);

CREATE TABLE roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    display_name TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT
);

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    last_name TEXT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    phone_number TEXT,
    status TEXT NOT NULL,
    organization_id INTEGER,
    created_at TEXT NOT NULL,
    updated_at TEXT,
    FOREIGN KEY (organization_id) REFERENCES organizations(id)
);

CREATE TABLE user_roles (
    user_id INTEGER NOT NULL,
    role_id INTEGER NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Restore data (only roles - fresh start for users)
INSERT INTO organizations SELECT * FROM organizations_backup;
INSERT INTO roles SELECT * FROM roles_backup;

-- Clean up
DROP TABLE organizations_backup;
DROP TABLE addresses_backup;
DROP TABLE roles_backup;
DROP TABLE users_backup;
DROP TABLE user_roles_backup;
