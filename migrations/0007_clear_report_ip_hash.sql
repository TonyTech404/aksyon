-- Reports no longer keep ip_hash. The rate limit uses its own table.
UPDATE reports SET ip_hash = NULL WHERE ip_hash IS NOT NULL;
