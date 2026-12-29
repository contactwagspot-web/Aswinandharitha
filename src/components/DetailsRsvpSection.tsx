import React, { useState } from 'react';
import { Calendar, Check, Clock, ExternalLink, MapPin } from 'lucide-react';
import {
  GOOGLE_MAPS_DIRECTIONS_URL,
  WEDDING_TIME_DISPLAY,
  WEDDING_VENUE_ADDRESS,
  WEDDING_VENUE_CITY,
  WEDDING_VENUE_NAME,
  buildCalendarIcsContent,
  createRsvpRecord,
  validateRsvpForm,
  type AttendanceChoice,
  type RsvpRecord,
  type RsvpValidationErrors,
} from '../utils/weddingMath';
import { clearRsvp, loadRsvp, saveRsvp } from '../utils/rsvpStorage';
import { CornerFiligree, DiamondRule } from './Ornaments';
import floralCorner from '../assets/images/floral_corner_burgundy_1798555149912.jpg';

const FLORAL_CORNER = floralCorner;

export const DetailsRsvpSection: React.FC = () => {
  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(() => loadRsvp());
  const [editing, setEditing] = useState<boolean>(!loadRsvp());

  const [guestName, setGuestName] = useState(savedRsvp?.guestName ?? '');
  const [guestCount, setGuestCount] = useState<number>(savedRsvp?.guestCount ?? 2);
  const [attendance, setAttendance] = useState<AttendanceChoice>(savedRsvp?.attendance ?? 'attending');
  const [message, setMessage] = useState(savedRsvp?.message ?? '');
  const [errors, setErrors] = useState<RsvpValidationErrors>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateRsvpForm({ guestName, guestCount, attendance, message });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const record = createRsvpRecord({ guestName, guestCount, attendance, message });
    saveRsvp(record);
    setSavedRsvp(record);
    setEditing(false);
  };

  const handleEdit = () => {
    if (savedRsvp) {
      setGuestName(savedRsvp.guestName);
      setGuestCount(savedRsvp.guestCount);
      setAttendance(savedRsvp.attendance);
      setMessage(savedRsvp.message);
    }
    setEditing(true);
  };

  const handleReset = () => {
    clearRsvp();
    setSavedRsvp(null);
    setGuestName('');
    setGuestCount(2);
    setAttendance('attending');
    setMessage('');
    setErrors({});
    setEditing(true);
  };

  const handleDownloadCalendar = () => {
    const ics = buildCalendarIcsContent();
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ashwin-haritha-wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="details"
      aria-label="Wedding details and RSVP"
      className="relative w-full overflow-hidden pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 border-t border-[#B9955B]/25"
      style={{
        background: 'linear-gradient(180deg, #F8F1E8 0%, #FFFDF8 70%, #F8F1E8 100%)',
      }}
    >
      {/* Delicate background corner watercolor florals */}
      <img
        src={FLORAL_CORNER}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute -bottom-10 -left-10 w-56 sm:w-72 opacity-60 floral-corner-blend -scale-y-100"
      />
      <img
        src={FLORAL_CORNER}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute -top-10 -right-10 w-48 sm:w-64 opacity-50 floral-corner-blend -scale-x-100"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <p className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#8F6E3A]">
            When &amp; Where
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#790F20] mt-2 text-balance">
            Wedding Details &amp; RSVP
          </h2>
          <DiamondRule className="w-40 mx-auto mt-5" tone="gold" />
        </div>

        {/* Balanced 2-column layout with matching height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Venue & Schedule Column */}
          <div className="lg:col-span-5 relative paper-texture border border-[#B9955B]/45 p-7 sm:p-10 flex flex-col justify-between">
            <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-7 h-7" />
            <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-7 h-7 -scale-x-100" />
            <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-7 h-7 -scale-y-100" />
            <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-7 h-7 rotate-180" />

            <div>
              <p className="font-script text-3xl text-[#B9955B]">The Ceremony</p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#790F20] mt-1">
                {WEDDING_VENUE_NAME}
              </h3>

              <dl className="mt-7 divide-y divide-[#B9955B]/25 border-t border-b border-[#B9955B]/25">
                <div className="py-4 flex items-start gap-3.5">
                  <Calendar className="w-4 h-4 text-[#8F6E3A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-xs uppercase tracking-[0.22em] text-[#76585C]">
                      Date
                    </dt>
                    <dd className="font-body text-base text-[#3A1219] mt-0.5">
                      Monday, 20 September 2027
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#8F6E3A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-xs uppercase tracking-[0.22em] text-[#76585C]">
                      Muhurtham &amp; Reception
                    </dt>
                    <dd className="font-body text-base text-[#3A1219] mt-0.5">
                      {WEDDING_TIME_DISPLAY} onwards
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#8F6E3A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-xs uppercase tracking-[0.22em] text-[#76585C]">
                      Venue &amp; Address
                    </dt>
                    <dd className="font-body text-base text-[#3A1219] mt-0.5 leading-relaxed">
                      {WEDDING_VENUE_NAME}{' '}
                      <br />
                      {WEDDING_VENUE_ADDRESS}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#790F20] hover:bg-[#8B1529] text-[#FFFDF8] font-display text-xs sm:text-sm tracking-[0.18em] uppercase rounded-sm transition-colors whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#B9955B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                Google Maps Directions
                <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadCalendar}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#B9955B]/70 hover:border-[#790F20] text-[#790F20] hover:bg-[#F8F1E8] font-display text-xs sm:text-sm tracking-[0.16em] uppercase rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B9955B]"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                Save Date to Calendar
              </button>
            </div>
          </div>

          {/* RSVP Form / Confirmation Column */}
          <div
            id="rsvp"
            className="lg:col-span-7 relative bg-[#FFFDF8] border border-[#B9955B]/45 p-7 sm:p-10 flex flex-col justify-between"
          >
            {!editing && savedRsvp ? (
              <div
                className="flex flex-col items-center justify-center text-center my-auto py-8"
                data-testid="rsvp-confirmation"
              >
                <div className="w-12 h-12 rounded-full border border-[#B9955B] bg-[#F8F1E8] flex items-center justify-center mb-5">
                  <Check className="w-6 h-6 text-[#790F20]" aria-hidden="true" />
                </div>

                <p className="font-script text-3xl sm:text-4xl text-[#B9955B]">
                  Thank You
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#790F20] mt-1">
                  Your RSVP is Confirmed
                </h3>

                <DiamondRule className="w-32 my-5" tone="gold" />

                <dl className="w-full max-w-sm space-y-2.5 text-sm font-body text-[#4A121C]">
                  <div className="flex justify-between gap-4 border-b border-[#B9955B]/20 pb-2">
                    <dt className="text-[#76585C]">Guest Name</dt>
                    <dd className="font-medium text-right">{savedRsvp.guestName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#B9955B]/20 pb-2">
                    <dt className="text-[#76585C]">Attendance</dt>
                    <dd className="font-medium text-right">
                      {savedRsvp.attendance === 'attending'
                        ? 'Joyfully Attending'
                        : 'Regretfully Declining'}
                    </dd>
                  </div>
                  {savedRsvp.attendance === 'attending' && (
                    <div className="flex justify-between gap-4 border-b border-[#B9955B]/20 pb-2">
                      <dt className="text-[#76585C]">Guests</dt>
                      <dd className="font-medium tabular-nums text-right">
                        {savedRsvp.guestCount}
                      </dd>
                    </div>
                  )}
                  {savedRsvp.message && (
                    <div className="pt-2 text-center">
                      <dt className="text-xs uppercase tracking-[0.18em] text-[#76585C] font-display mb-1">
                        Your Message
                      </dt>
                      <dd className="italic text-[#5C2630]">&ldquo;{savedRsvp.message}&rdquo;</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="px-5 py-2.5 border border-[#790F20]/40 hover:border-[#790F20] text-[#790F20] font-display text-xs sm:text-sm tracking-[0.18em] uppercase rounded-sm transition-colors cursor-pointer"
                  >
                    Update RSVP
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-[#76585C] hover:text-[#790F20] font-display text-xs sm:text-sm tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col h-full">
                <div>
                  <p className="font-script text-3xl text-[#B9955B]">Kindly Respond</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#790F20] mt-1">
                    Confirm Your Attendance
                  </h3>
                  <p className="font-body text-sm text-[#76585C] mt-1.5">
                    Please let us know by 1 September 2027 so we can prepare a warm welcome for you.
                  </p>
                </div>

                <div className="mt-7 space-y-5 flex-1">
                  {/* Guest name */}
                  <div>
                    <label
                      htmlFor="rsvp-guest-name"
                      className="block font-display text-xs uppercase tracking-[0.22em] text-[#5C2630] mb-1.5"
                    >
                      Guest Name
                    </label>
                    <input
                      id="rsvp-guest-name"
                      name="guestName"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (errors.guestName) {
                          setErrors((prev) => ({ ...prev, guestName: undefined }));
                        }
                      }}
                      placeholder="Enter your full name"
                      aria-invalid={errors.guestName ? 'true' : 'false'}
                      aria-describedby={errors.guestName ? 'rsvp-name-error' : undefined}
                      className={`w-full bg-transparent border-b px-0 py-2.5 text-base font-body text-[#3A1219] placeholder:text-[#A48B8E] focus:outline-none transition-colors ${
                        errors.guestName
                          ? 'border-[#8B1529]'
                          : 'border-[#B9955B]/60 focus:border-[#790F20]'
                      }`}
                    />
                    {errors.guestName && (
                      <p
                        id="rsvp-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-body text-[#8B1529]"
                      >
                        {errors.guestName}
                      </p>
                    )}
                  </div>

                  {/* Attendance confirmation segmented control */}
                  <fieldset>
                    <legend className="block font-display text-xs uppercase tracking-[0.22em] text-[#5C2630] mb-2">
                      Attendance Confirmation
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setAttendance('attending')}
                        aria-pressed={attendance === 'attending'}
                        className={`py-3 px-4 border text-sm font-body transition-colors rounded-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B9955B] ${
                          attendance === 'attending'
                            ? 'bg-[#790F20] text-[#FFFDF8] border-[#790F20]'
                            : 'bg-[#FFFDF8] text-[#4A121C] border-[#B9955B]/55 hover:border-[#790F20]'
                        }`}
                      >
                        Joyfully Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttendance('declining')}
                        aria-pressed={attendance === 'declining'}
                        className={`py-3 px-4 border text-sm font-body transition-colors rounded-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B9955B] ${
                          attendance === 'declining'
                            ? 'bg-[#790F20] text-[#FFFDF8] border-[#790F20]'
                            : 'bg-[#FFFDF8] text-[#4A121C] border-[#B9955B]/55 hover:border-[#790F20]'
                        }`}
                      >
                        Regretfully Declining
                      </button>
                    </div>
                  </fieldset>

                  {/* Number of guests */}
                  {attendance === 'attending' && (
                    <div>
                      <label
                        htmlFor="rsvp-guest-count"
                        className="block font-display text-xs uppercase tracking-[0.22em] text-[#5C2630] mb-1.5"
                      >
                        Number of Guests
                      </label>
                      <select
                        id="rsvp-guest-count"
                        name="guestCount"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full sm:w-44 bg-[#FFFDF8] border-b border-[#B9955B]/60 focus:border-[#790F20] py-2.5 text-base font-body text-[#3A1219] focus:outline-none transition-colors cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Optional message */}
                  <div>
                    <label
                      htmlFor="rsvp-message"
                      className="block font-display text-xs uppercase tracking-[0.22em] text-[#5C2630] mb-1.5"
                    >
                      Optional Message
                    </label>
                    <textarea
                      id="rsvp-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your wishes or blessings for Ashwin & Haritha"
                      className="w-full bg-transparent border border-[#B9955B]/45 focus:border-[#790F20] rounded-sm px-3.5 py-2.5 text-base font-body text-[#3A1219] placeholder:text-[#A48B8E] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-4">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none px-8 py-3.5 bg-[#790F20] hover:bg-[#8B1529] text-[#FFFDF8] font-display text-sm tracking-[0.2em] uppercase rounded-sm transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B9955B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
                  >
                    Confirm RSVP
                  </button>
                  {savedRsvp && (
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="text-sm font-display tracking-[0.14em] uppercase text-[#76585C] hover:text-[#790F20] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Closing heartfelt message & minimal footer */}
        <footer className="mt-20 sm:mt-24 pt-12 border-t border-[#B9955B]/30 text-center">
          <p className="font-display italic text-2xl sm:text-4xl text-[#790F20] max-w-2xl mx-auto leading-snug text-balance">
            &ldquo;We Would Love to Celebrate This Special Day With You.&rdquo;
          </p>

          <DiamondRule className="w-40 mx-auto my-6" tone="gold" />

          <p className="font-display text-base sm:text-lg tracking-[0.26em] uppercase text-[#790F20]">
            ASHWIN &amp; HARITHA
          </p>
          <p className="font-body text-xs sm:text-sm text-[#76585C] mt-1.5">
            20 September 2027 &middot; {WEDDING_VENUE_NAME}, {WEDDING_VENUE_CITY}
          </p>
        </footer>
      </div>
    </section>
  );
};
