const DEVICE_TOKEN_KEY = 'aksyon_lgu_device_token_v1';
const MY_REPORTS_KEY = 'aksyon_lgu_my_reports_v1';

export function getDeviceToken(): string {
  try {
    let token = localStorage.getItem(DEVICE_TOKEN_KEY);
    if (!token) {
      token = crypto.randomUUID
        ? crypto.randomUUID()
        : `dev-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(DEVICE_TOKEN_KEY, token);
    }
    return token;
  } catch {
    return 'session-anon';
  }
}

export interface SavedReportRef {
  ref_code: string;
  title: string;
  lgu_name: string;
  created_at: string;
}

export function getSavedReportRefs(): SavedReportRef[] {
  try {
    const raw = localStorage.getItem(MY_REPORTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SavedReportRef[];
  } catch {
    return [];
  }
}

export function saveReportRef(entry: SavedReportRef): void {
  try {
    const current = getSavedReportRefs().filter((r) => r.ref_code !== entry.ref_code);
    current.unshift(entry);
    localStorage.setItem(MY_REPORTS_KEY, JSON.stringify(current.slice(0, 50)));
  } catch {
    // ignore storage quota errors
  }
}
