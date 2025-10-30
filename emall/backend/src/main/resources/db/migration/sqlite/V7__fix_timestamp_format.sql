-- Fix timestamp format from epoch milliseconds to ISO format for LocalDateTime compatibility
-- SQLite stores timestamps as epoch milliseconds but Hibernate expects ISO format for LocalDateTime

-- Update all timestamp columns to use proper ISO format or set to NULL
-- This will allow Hibernate to handle timestamps properly

-- Fix organizations timestamps
UPDATE organizations SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;

-- Fix users timestamps
UPDATE users SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;

-- Fix roles timestamps
UPDATE roles SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;

-- Fix space_types timestamps (if they exist)
UPDATE space_types SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;

-- Fix bookings timestamps (if they exist)
UPDATE bookings SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;

-- Fix complaints timestamps (if they exist)
UPDATE complaints SET 
    created_at = CASE 
        WHEN created_at IS NOT NULL AND created_at != '' AND LENGTH(created_at) > 10 
        THEN datetime(CAST(created_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END,
    updated_at = CASE 
        WHEN updated_at IS NOT NULL AND updated_at != '' AND LENGTH(updated_at) > 10 
        THEN datetime(CAST(updated_at AS INTEGER) / 1000, 'unixepoch', 'localtime')
        ELSE NULL 
    END
WHERE created_at IS NOT NULL OR updated_at IS NOT NULL;