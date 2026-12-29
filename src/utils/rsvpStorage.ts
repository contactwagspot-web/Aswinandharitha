import { type RsvpRecord } from './weddingMath';

const STORAGE_KEY = 'ashwin-haritha-rsvp-v1';

export function loadRsvp(): RsvpRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RsvpRecord>;
    if (
      typeof parsed.guestName === 'string' &&
      typeof parsed.guestCount === 'number' &&
      (parsed.attendance === 'attending' || parsed.attendance === 'declining')
    ) {
      return {
        guestName: parsed.guestName,
        guestCount: parsed.guestCount,
        attendance: parsed.attendance,
        message: typeof parsed.message === 'string' ? parsed.message : '',
        submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveRsvp(record: RsvpRecord): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

export function clearRsvp(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully.
  }
}
