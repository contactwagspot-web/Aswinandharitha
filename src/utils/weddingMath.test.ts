import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCountdown,
  computeScrollRollState,
  createRsvpRecord,
  padTwo,
  validateRsvpForm,
  WEDDING_TARGET_MS,
} from './weddingMath';

test('computeCountdown calculates exact days, hours, minutes, and seconds', () => {
  const delta = ((3 * 86400) + (5 * 3600) + (12 * 60) + 45) * 1000;
  const result = computeCountdown(WEDDING_TARGET_MS - delta, WEDDING_TARGET_MS);
  assert.deepEqual(result, {
    days: 3,
    hours: 5,
    minutes: 12,
    seconds: 45,
    isPast: false,
  });
});

test('computeCountdown clamps past dates to zero and sets isPast', () => {
  const result = computeCountdown(WEDDING_TARGET_MS + 10_000, WEDDING_TARGET_MS);
  assert.deepEqual(result, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });
});

test('padTwo pads single digits with leading zero', () => {
  assert.equal(padTwo(0), '00');
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(12), '12');
  assert.equal(padTwo(345), '345');
});

test('computeScrollRollState starts rolled and finishes fully open and flat', () => {
  const start = computeScrollRollState(0);
  const mid = computeScrollRollState(0.45);
  const end = computeScrollRollState(1);

  assert.equal(start.revealPercent, 8);
  assert.ok(start.cardRotateX > 10);
  assert.ok(mid.revealPercent > start.revealPercent && mid.revealPercent < end.revealPercent);
  assert.equal(end.revealPercent, 100);
  assert.equal(end.cardRotateX, 0);
  assert.equal(end.contentOpacity, 1);
});

test('validateRsvpForm rejects blank names and invalid guest counts', () => {
  const invalid = validateRsvpForm({
    guestName: '  ',
    guestCount: 12,
    attendance: 'attending',
    message: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.guestName);
  assert.ok(invalid.errors.guestCount);

  const valid = validateRsvpForm({
    guestName: 'Meera Nair',
    guestCount: 2,
    attendance: 'attending',
    message: 'Warmest wishes!',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('createRsvpRecord trims fields and normalizes declining guest count', () => {
  const record = createRsvpRecord(
    {
      guestName: '  Arjun Menon  ',
      guestCount: 4,
      attendance: 'declining',
      message: '  Sending blessings  ',
    },
    '2027-01-10T10:00:00.000Z'
  );
  assert.deepEqual(record, {
    guestName: 'Arjun Menon',
    guestCount: 1,
    attendance: 'declining',
    message: 'Sending blessings',
    submittedAt: '2027-01-10T10:00:00.000Z',
  });
});
