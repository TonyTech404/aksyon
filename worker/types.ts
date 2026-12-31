export interface Env {
  DB: D1Database;
  PHOTOS: R2Bucket;
  ASSETS: Fetcher;
  ENVIRONMENT?: string;
  MAX_IMAGE_BYTES?: string;
  TURNSTILE_ENABLED?: string;
  TURNSTILE_SECRET_KEY?: string;
  CLERK_SECRET_KEY?: string;
  SUPER_ADMIN_EMAILS?: string;
  SITE_URL?: string;
  RESEND_API_KEY?: string;
  ALERT_FROM_EMAIL?: string;
}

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
