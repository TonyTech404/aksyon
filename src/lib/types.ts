export type Lang = 'tl' | 'en' | 'il' | 'bi';

export type CategoryId =
  | 'garbage'
  | 'pothole'
  | 'streetlight'
  | 'drainage'
  | 'dumping'
  | 'signage'
  | 'sidewalk'
  | 'other';

export type OfficialStatus =
  | 'awaiting_lgu_rep'
  | 'submitted'
  | 'assigned'
  | 'in_progress'
  | 'resolved'
  | 'rejected';

export type CitizenStatus = 'unverified' | 'confirmed_open' | 'mixed' | 'confirmed_fixed';
export type PollVote = 'fixed' | 'open' | 'worse';
export type PhotoSlot = 'wide' | 'closeup' | 'landmark' | 'followup';

export interface Lgu {
  id: string;
  psgc_code: string;
  name: string;
  kind: 'city' | 'municipality';
  province: string;
  region: string;
  center_lat: number;
  center_lng: number;
  zoom: number;
  admin_status: 'active' | 'awaiting_rep';
  office_name: string | null;
  response_sla_hours: number;
  report_count?: number;
  resolved_count?: number;
}

export interface ReportPhoto {
  id: string;
  slot: PhotoSlot;
  url: string;
  mime_type: string;
  size_bytes: number;
  width?: number;
  height?: number;
}

export interface ReportUpdate {
  id: string;
  actor_type: 'system' | 'lgu_admin' | 'citizen';
  actor_label: string;
  status: OfficialStatus | null;
  message: string;
  created_at: string;
}

export interface CivicReport {
  id: string;
  ref_code: string;
  lgu_id: string;
  lgu_name: string;
  province: string;
  region: string;
  lgu_admin_status: 'active' | 'awaiting_rep';
  office_name: string | null;
  barangay: string;
  address_hint: string | null;
  category_id: CategoryId;
  title: string;
  description: string;
  lat: number;
  lng: number;
  date_seen: string;
  official_status: OfficialStatus;
  official_note: string | null;
  citizen_status: CitizenStatus;
  upvote_count: number;
  has_upvoted?: boolean;
  poll_fixed: number;
  poll_open: number;
  poll_worse: number;
  user_poll_vote?: PollVote | null;
  photos: ReportPhoto[];
  updates?: ReportUpdate[];
  created_at: string;
  updated_at: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label_tl: string;
  label_en: string;
  desc_tl: string;
  desc_en: string;
  color: string;
  bg: string;
  icon: string;
}
