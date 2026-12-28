-- Remove the sample reports added by 0002 so only real citizen reports are public.
-- The seed-hash check keeps this from ever touching a real report.
-- Updates, photos, upvotes and polls for these reports go with them (ON DELETE CASCADE).
DELETE FROM reports
WHERE reporter_token_hash LIKE 'seed-hash-%'
  AND id IN (
    'rpt-qc-01',
    'rpt-qc-02',
    'rpt-qc-03',
    'rpt-qc-04',
    'rpt-qc-05',
    'rpt-mnl-01',
    'rpt-psg-01',
    'rpt-ceb-01',
    'rpt-bag-01',
    'rpt-dvo-01'
  );
