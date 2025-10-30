-- Remove timestamp columns from user_roles as it's just a join table
CREATE TABLE user_roles_new (
    user_id INTEGER NOT NULL,
    role_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Copy data (exclude timestamp columns)
INSERT INTO user_roles_new (user_id, role_id)
SELECT user_id, role_id FROM user_roles;

-- Replace table
DROP TABLE user_roles;
ALTER TABLE user_roles_new RENAME TO user_roles;
