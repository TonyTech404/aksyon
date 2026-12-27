-- AksyonLGU Seed Data (Nationwide Philippine sample covering claimed & awaiting_rep LGUs)

INSERT OR IGNORE INTO categories (id, label_tl, label_en, sort_order) VALUES
  ('garbage', 'Di-nakolektang Basura', 'Uncollected Garbage', 1),
  ('pothole', 'Lubak / Sirang Kalsada', 'Pothole / Road Damage', 2),
  ('streetlight', 'Sirang Streetlight', 'Streetlight Outage', 3),
  ('drainage', 'Baradong Kanal / Baha', 'Clogged Drainage', 4),
  ('dumping', 'Ilegal na Tambak', 'Illegal Dumping', 5),
  ('signage', 'Trapiko / Karatula', 'Traffic / Signage', 6),
  ('sidewalk', 'Bangketa / Manhole', 'Sidewalk / Manhole', 7),
  ('other', 'Ibang Isyung Bayan', 'Other Civic Issue', 8);

INSERT OR IGNORE INTO lgus (id, psgc_code, name, kind, province, region, center_lat, center_lng, zoom, admin_status, office_name, response_sla_hours) VALUES
  ('ph-ncr-quezon-city', '137404000', 'Quezon City', 'city', 'Metro Manila', 'NCR', 14.6507, 121.0494, 12.6, 'active', 'QC Helpline 122 Action Team', 48),
  ('ph-ncr-manila', '133900000', 'City of Manila', 'city', 'Metro Manila', 'NCR', 14.5995, 120.9842, 12.8, 'active', 'Manila Public Works & Dispatch', 48),
  ('ph-ncr-makati', '137602000', 'Makati City', 'city', 'Metro Manila', 'NCR', 14.5547, 121.0244, 13.0, 'active', 'Makati Action Center', 36),
  ('ph-ncr-pasig', '137403000', 'Pasig City', 'city', 'Metro Manila', 'NCR', 14.5764, 121.0851, 12.9, 'awaiting_rep', NULL, 72),
  ('ph-car-baguio', '141102000', 'Baguio City', 'city', 'Benguet', 'CAR', 16.4023, 120.5960, 13.2, 'active', 'Baguio City Command Center', 48),
  ('ph-r7-cebu-city', '072217000', 'Cebu City', 'city', 'Cebu', 'Region VII', 10.3157, 123.8854, 12.6, 'active', 'Cebu City Action Desk', 72),
  ('ph-r6-iloilo-city', '063022000', 'Iloilo City', 'city', 'Iloilo', 'Region VI', 10.7202, 122.5621, 12.8, 'awaiting_rep', NULL, 72),
  ('ph-r11-davao-city', '112402000', 'Davao City', 'city', 'Davao del Sur', 'Region XI', 7.0707, 125.6087, 12.2, 'active', 'Davao Central 911 / Action Unit', 48),
  ('ph-r4a-antipolo', '045802000', 'Antipolo City', 'city', 'Rizal', 'Region IV-A', 14.6255, 121.1245, 12.6, 'awaiting_rep', NULL, 72),
  ('ph-r3-san-fernando', '035416000', 'San Fernando', 'city', 'Pampanga', 'Region III', 15.0286, 120.6898, 12.8, 'awaiting_rep', NULL, 72),
  ('ph-r10-cdo', '104305000', 'Cagayan de Oro', 'city', 'Misamis Oriental', 'Region X', 8.4542, 124.6319, 12.6, 'awaiting_rep', NULL, 72),
  ('ph-r4a-tagaytay', '042119000', 'Tagaytay City', 'city', 'Cavite', 'Region IV-A', 14.1153, 120.9621, 12.8, 'awaiting_rep', NULL, 72);

INSERT OR IGNORE INTO reports (
  id, ref_code, lgu_id, barangay, address_hint, category_id, title, description,
  lat, lng, date_seen, official_status, official_note, citizen_status,
  upvote_count, poll_fixed, poll_open, poll_worse, reporter_token_hash, created_at, updated_at
) VALUES
  (
    'rpt-qc-01', 'AKL-26-1042', 'ph-ncr-quezon-city', 'Brgy. Central',
    'Corner East Ave. at Matapang St., malapit sa footbridge', 'pothole',
    'Malalim na lubak sa inner lane ng East Ave.',
    'May dalawang malalim na lubak na halos 15cm ang lalim. Delikado lalo na sa mga motorsiklo pag umuulan at natatakpan ng tubig.',
    14.6458, 121.0459, '2026-12-23', 'in_progress',
    'Dispatched ang QC Engineering pothole crew. Naka-schedule ang asphalt patching gabi ng Dec 28.',
    'confirmed_open', 47, 2, 19, 6, 'seed-hash-01',
    '2026-12-23T06:15:00Z', '2026-12-27T08:30:00Z'
  ),
  (
    'rpt-qc-02', 'AKL-26-1048', 'ph-ncr-quezon-city', 'Brgy. Kamuning',
    'K-1st St. bago mag-EDSA', 'streetlight',
    '4 na magkasunod na patay na poste ng ilaw',
    'Halos isang linggo nang madilim ang kahabaan ng K-1st St. Maraming commuter na naglalakad galing MRT sa gabi.',
    14.6327, 121.0431, '2026-12-24', 'assigned',
    'Na-assign na sa electrical maintenance team. Kasama sa LED replacement batch.',
    'confirmed_open', 31, 0, 14, 3, 'seed-hash-02',
    '2026-12-24T11:40:00Z', '2026-12-26T02:10:00Z'
  ),
  (
    'rpt-qc-03', 'AKL-26-1051', 'ph-ncr-quezon-city', 'Brgy. Batasan Hills',
    'IBP Road, tapat ng covered court', 'garbage',
    'Hindi nakolektang basura ng 3 araw sa kanto',
    'Umapaw na ang mga sako sa pickup point at nagkakaroon ng masangsang na amoy malapit sa paradahan.',
    14.6821, 121.0897, '2026-12-26', 'resolved',
    'Nakolekta na at na-disinfect ang corner pickup area noong Dec 27, 6:10 AM.',
    'confirmed_fixed', 22, 15, 1, 0, 'seed-hash-03',
    '2026-12-26T01:20:00Z', '2026-12-27T00:15:00Z'
  ),
  (
    'rpt-qc-04', 'AKL-26-1055', 'ph-ncr-quezon-city', 'Brgy. Teachers Village West',
    'Maginhawa St. cor. Malingap', 'sidewalk',
    'Walang takip na manhole sa gilid ng bangketa',
    'Basag at bukas ang steel grating ng manhole. Nilagyan lang ng sanga at cone ng mga residente bilang pansamantalang babala.',
    14.6455, 121.0598, '2026-12-25', 'submitted',
    NULL,
    'confirmed_open', 64, 0, 28, 12, 'seed-hash-04',
    '2026-12-25T09:05:00Z', '2026-12-25T09:05:00Z'
  ),
  (
    'rpt-qc-05', 'AKL-26-1060', 'ph-ncr-quezon-city', 'Brgy. Project 4',
    'Aurora Blvd. malapit sa P. Tuazon underpass', 'drainage',
    'Baradong storm drain, mabilis bumaha kahit ambon',
    'Puno ng plastik at dahon ang tatlong inlet. Umaabot ng hanggang bukung-bukong ang tubig pagkatapos ng 15 minutong ulan.',
    14.6238, 121.0669, '2026-12-22', 'in_progress',
    'Nagsimula na ang declogging at vacuum truck clearing.',
    'mixed', 29, 4, 7, 1, 'seed-hash-05',
    '2026-12-22T07:50:00Z', '2026-12-26T15:00:00Z'
  ),
  (
    'rpt-mnl-01', 'AKL-26-1064', 'ph-ncr-manila', 'Brgy. 659',
    'Taft Ave. cor. Padre Faura', 'signage',
    'Nabaling pedestrian crossing sign at kupas na lane lines',
    'Nakatagilid ang karatula matapos ang huling malakas na ulan at halos hindi na makita ang zebra lane sa gabi.',
    14.5795, 120.9855, '2026-12-24', 'assigned',
    'Naipasa sa Manila Traffic and Parking Bureau para sa repainting at sign reset.',
    'confirmed_open', 19, 1, 9, 0, 'seed-hash-06',
    '2026-12-24T04:10:00Z', '2026-12-26T05:00:00Z'
  ),
  (
    'rpt-psg-01', 'AKL-26-1071', 'ph-ncr-pasig', 'Brgy. Kapasigan',
    'Likod ng lumang palengke, creek side', 'dumping',
    'Ilegal na tambak ng construction debris',
    'May nagbuhos ng semento, sirang kahoy, at gulong sa gilid ng daanan kagabi. Halos sakupin na ang kalahati ng lane.',
    14.5608, 121.0762, '2026-12-26', 'awaiting_lgu_rep',
    NULL,
    'confirmed_open', 38, 0, 16, 4, 'seed-hash-07',
    '2026-12-26T12:20:00Z', '2026-12-26T12:20:00Z'
  ),
  (
    'rpt-ceb-01', 'AKL-26-1078', 'ph-r7-cebu-city', 'Brgy. Lahug',
    'Gorordo Ave., near JY Square', 'drainage',
    'Sira at baradong canal cover na nagdudulot ng baha',
    'Puno ng basura ang drainage inlet sa gilid ng waiting shed. Umaapaw sa bangketa pag umuulan.',
    10.3264, 123.8981, '2026-12-25', 'assigned',
    'Queued for DPS declogging crew this week.',
    'confirmed_open', 27, 0, 11, 2, 'seed-hash-08',
    '2026-12-25T05:30:00Z', '2026-12-26T09:00:00Z'
  ),
  (
    'rpt-bag-01', 'AKL-26-1082', 'ph-car-baguio', 'Brgy. Session Road Area',
    'Upper Session Rd., malapit sa pedestrian lane', 'other',
    'Nakalaylay na malaking sanga ng pine tree sa daanan',
    'Pagkatapos ng malakas na hangin, bumaba ang isang makapal na sanga na halos dumikit na sa bubong ng jeep.',
    16.4106, 120.5979, '2026-12-27', 'in_progress',
    'Naka-cordon na ang area; paparating ang tree-trimming team ng CENRO.',
    'confirmed_open', 41, 1, 13, 3, 'seed-hash-09',
    '2026-12-27T01:45:00Z', '2026-12-27T03:10:00Z'
  ),
  (
    'rpt-dvo-01', 'AKL-26-1088', 'ph-r11-davao-city', 'Brgy. Poblacion',
    'CM Recto Ave., harap ng commercial arcade', 'sidewalk',
    'Nakausling sirang concrete tiles sa bangketa',
    'Ilang pedestrians na ang natisod lalo na senior citizens at may dalang stroller.',
    7.0715, 125.6114, '2026-12-21', 'resolved',
    'Na-level at napalitan na ng City Engineer''s Office ang 6 na basag na slab.',
    'confirmed_fixed', 16, 11, 0, 0, 'seed-hash-10',
    '2026-12-21T08:00:00Z', '2026-12-24T06:45:00Z'
  );

INSERT OR IGNORE INTO report_updates (id, report_id, actor_type, actor_label, status, message, created_at) VALUES
  ('upd-01', 'rpt-qc-01', 'system', 'AksyonLGU', 'submitted', 'Na-submit nang anonymous at na-route sa Quezon City Action Team.', '2026-12-23T06:15:00Z'),
  ('upd-02', 'rpt-qc-01', 'lgu_admin', 'QC Helpline 122 Action Team', 'assigned', 'Na-verify ang photo evidence at naipasa sa Engineering District IV.', '2026-12-24T02:00:00Z'),
  ('upd-03', 'rpt-qc-01', 'lgu_admin', 'QC Helpline 122 Action Team', 'in_progress', 'Naka-schedule ang asphalt patching gabi ng Dec 28.', '2026-12-27T08:30:00Z'),
  ('upd-04', 'rpt-psg-01', 'system', 'AksyonLGU', 'awaiting_lgu_rep', 'Live sa mapa para makita ng publiko habang hinihintay ang verified Pasig City admin rep.', '2026-12-26T12:20:00Z');
