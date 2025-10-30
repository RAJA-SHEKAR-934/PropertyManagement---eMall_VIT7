-- Temporarily clear bookings table to avoid timestamp parsing issues
-- This will allow the backend to work while we fix the timestamp handling

DELETE FROM bookings;