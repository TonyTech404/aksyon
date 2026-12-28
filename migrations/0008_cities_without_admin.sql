-- Some cities were seeded as active but have no admin account yet.
UPDATE lgus SET admin_status = 'awaiting_rep'
WHERE admin_status = 'active'
  AND id NOT IN (SELECT lgu_id FROM lgu_admins WHERE verified_at IS NOT NULL);
