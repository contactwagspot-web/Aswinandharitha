export const WEDDING_DATE_DISPLAY = '20 SEPTEMBER 2027';
export const WEDDING_TIME_DISPLAY = '11:00 AM';
export const WEDDING_VENUE_NAME = 'Grand Palace Auditorium';
export const WEDDING_VENUE_CITY = 'Calicut';
export const WEDDING_VENUE_ADDRESS = 'Beach Road, West Hill, Calicut, Kerala 673005';
// 20 September 2027, 11:00 AM IST (+05:30)
export const WEDDING_TARGET_ISO = '2027-09-20T11:00:00+05:30';
export const WEDDING_TARGET_MS = Date.parse(WEDDING_TARGET_ISO);

export const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Grand+Palace+Auditorium+Calicut+Kerala';

export const WEBP_INTRO_PATH = 'assets/aistudio/Aswin_a777bf6c.webp';
export const WEBP_FRAME_COUNT = 96;

export function getIntroFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(WEBP_FRAME_COUNT - 1, Math.round(index)));
  return `frames/frame_${String(clamped).padStart(3, '0')}.webp`;
}

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function computeCountdown(nowMs: number, targetMs: number = WEDDING_TARGET_MS): CountdownValues {
  const diff = targetMs - nowMs;
  if (!Number.isFinite(diff) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

export function padTwo(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Maps normalized scroll progress (0..1) to an exact animated WebP frame index.
 */
export function computeWebpFrameIndex(progress: number, frameCount: number): number {
  if (!Number.isFinite(frameCount) || frameCount <= 1) return 0;
  const clamped = clamp01(progress);
  return Math.min(frameCount - 1, Math.round(clamped * (frameCount - 1)));
}

export interface RollTransformState {
  revealPercent: number;
  cardRotateX: number;
  cardScale: number;
  rollerProgress: number;
  shadowOpacity: number;
  contentOpacity: number;
  tasselSwayDeg: number;
}

/**
 * Computes realistic physical paper scroll unrolling kinematics from scroll progress (0..1).
 */
export function computeScrollRollState(progress: number): RollTransformState {
  const p = clamp01(progress);
  // Phase 0..0.85 unrolls the paper smoothly; 0.85..1 settles flat in full clarity
  const unrollRaw = clamp01(p / 0.86);
  // Smooth easeInOutSine so the scroll accelerates gently then settles softly
  const eased = -(Math.cos(Math.PI * unrollRaw) - 1) / 2;

  // Starts slightly curled at 12% so the top gold header and edge peek out
  const revealFraction = 0.08 + eased * 0.92;
  const cardRotateX = (1 - eased) * 14;
  const cardScale = 0.96 + eased * 0.04;
  const shadowOpacity = 0.14 + Math.sin(unrollRaw * Math.PI) * 0.24;
  const contentOpacity = clamp01((eased - 0.04) / 0.34);
  const tasselSwayDeg = Math.sin(p * Math.PI * 2.5) * 4 * (1 - p * 0.4);

  return {
    revealPercent: Number((revealFraction * 100).toFixed(3)),
    cardRotateX: Number(cardRotateX.toFixed(3)),
    cardScale: Number(cardScale.toFixed(4)),
    rollerProgress: Number(revealFraction.toFixed(4)),
    shadowOpacity: Number(shadowOpacity.toFixed(3)),
    contentOpacity: Number(contentOpacity.toFixed(3)),
    tasselSwayDeg: Number(tasselSwayDeg.toFixed(2)),
  };
}

export type AttendanceChoice = 'attending' | 'declining';

export interface RsvpFormValues {
  guestName: string;
  guestCount: number;
  attendance: AttendanceChoice;
  message: string;
}

export interface RsvpValidationErrors {
  guestName?: string;
  guestCount?: string;
}

export interface RsvpRecord extends RsvpFormValues {
  submittedAt: string;
}

export function validateRsvpForm(input: RsvpFormValues): {
  isValid: boolean;
  errors: RsvpValidationErrors;
} {
  const errors: RsvpValidationErrors = {};
  const trimmedName = input.guestName.trim();

  if (trimmedName.length < 2) {
    errors.guestName = 'Please enter your full name so we can reserve your welcome.';
  }

  if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 8) {
    errors.guestCount = 'Please select between 1 and 8 guests.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createRsvpRecord(
  input: RsvpFormValues,
  submittedAt: string = new Date().toISOString()
): RsvpRecord {
  return {
    guestName: input.guestName.trim(),
    guestCount: input.attendance === 'declining' ? 1 : Math.min(8, Math.max(1, Math.round(input.guestCount))),
    attendance: input.attendance,
    message: input.message.trim(),
    submittedAt,
  };
}

export function buildCalendarIcsContent(): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ashwin and Haritha//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:ashwin-haritha-wedding-20270920@calicut',
    'DTSTAMP:20261229T000000Z',
    'DTSTART:20270920T053000Z',
    'DTEND:20270920T093000Z',
    'SUMMARY:Wedding of Ashwin & Haritha',
    'DESCRIPTION:We would love to celebrate this special day with you.',
    `LOCATION:${WEDDING_VENUE_NAME}\\, ${WEDDING_VENUE_ADDRESS}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
