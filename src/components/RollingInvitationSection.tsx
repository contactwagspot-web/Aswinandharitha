import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  WEDDING_TIME_DISPLAY,
  WEDDING_VENUE_CITY,
  WEDDING_VENUE_NAME,
  computeScrollRollState,
  type RollTransformState,
} from '../utils/weddingMath';
import { CornerFiligree, DiamondRule, LotusCrest } from './Ornaments';
import floralCorner from '../assets/images/floral_corner_burgundy_1798555149912.jpg';

gsap.registerPlugin(ScrollTrigger);

const FLORAL_CORNER = floralCorner;

const INITIAL_ROLL_STATE = computeScrollRollState(0);

/**
 * Physical 3D rolling wedding invitation scroll.
 * Begins rolled tightly near the top brass dowel and gradually unrolls downward
 * with cylindrical shading, moving cast shadow, perspective tilt, and silk tassel sway.
 */
export const RollingInvitationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [rollProgress, setRollProgress] = useState(0);
  const [roll, setRoll] = useState<RollTransformState>(INITIAL_ROLL_STATE);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setRollProgress(p);
          setRoll(computeScrollRollState(p));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const clipInsetBottom = Math.max(0, 100 - roll.revealPercent);

  return (
    <section
      id="invitation"
      ref={sectionRef}
      aria-label="Rolling wedding invitation card"
      data-testid="rolling-invitation-section"
      data-roll-progress={rollProgress.toFixed(3)}
      data-reveal-percent={roll.revealPercent.toFixed(1)}
      className="relative w-full min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-20 sm:pt-22 pb-10 sm:pb-12 px-4 sm:px-6"
      style={{
        background:
          'linear-gradient(180deg, #F8F1E8 0%, #EFE5D6 50%, #F8F1E8 100%)',
      }}
    >
      {/* Ambient soft spotlight behind the physical scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 65% at 50% 50%, rgba(255,253,248,0.85) 0%, rgba(248,241,232,0) 75%)',
        }}
      />

      {/* Quiet editorial prompt above the scroll */}
      <div className="relative z-10 text-center mb-5 sm:mb-7">
        <p className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#8F6E3A]">
          {rollProgress < 0.72 ? 'Scroll gently to unroll' : 'The Wedding Invitation'}
        </p>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative z-10 w-full max-w-[540px] mx-auto"
        style={{ perspective: '1600px' }}
      >
        <div
          className="relative w-full origin-top transition-transform duration-75"
          style={{
            transform: `rotateX(${roll.cardRotateX}deg) scale(${roll.cardScale})`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Decorative braided silk hanging cord above top scroll rod */}
          <div className="flex flex-col items-center -mb-1 pointer-events-none" aria-hidden="true">
            <div className="w-px h-5 bg-gradient-to-b from-transparent to-[#790F20]/60" />
            <div className="w-3 h-3 rounded-full border border-[#B9955B] bg-[#790F20]" />
          </div>

          {/* Stationary top antique brass roller rod */}
          <div className="relative z-30 flex items-center -mx-3 sm:-mx-5">
            <div className="w-5 sm:w-7 h-5 sm:h-6 rounded-full brass-finial shadow-md shrink-0 border border-[#7D5E2B]/50" />
            <div className="h-3.5 sm:h-4 flex-1 scroll-cylinder shadow-[0_6px_14px_rgba(62,24,24,0.22)] border-y border-[#8F6E3A]/45" />
            <div className="w-5 sm:w-7 h-5 sm:h-6 rounded-full brass-finial shadow-md shrink-0 border border-[#7D5E2B]/50" />
          </div>

          {/* Unrolling physical invitation paper body */}
          <div className="relative w-full">
            {/* Grounded soft cast shadow beneath the paper */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3 top-0 bottom-0 pointer-events-none rounded-b-sm transition-opacity duration-100"
              style={{
                boxShadow: '0 24px 48px -12px rgba(74, 18, 28, 0.24), 0 8px 20px -6px rgba(121, 15, 32, 0.14)',
                clipPath: `inset(0 -60px ${clipInsetBottom}% -60px)`,
                opacity: Math.max(0.25, roll.revealPercent / 100),
              }}
            />

            {/* Clipped paper sheet with genuine ivory linen texture & burgundy florals */}
            <div
              className="relative w-full paper-texture border-x border-[#B9955B]/45 overflow-hidden"
              style={{
                clipPath: `inset(0 0 ${clipInsetBottom}% 0)`,
              }}
            >
              {/* Inner delicate double champagne-gold border */}
              <div className="relative m-2.5 sm:m-3 border border-[#B9955B]/65 p-1.5">
                <div className="relative border border-[#B9955B]/35 px-6 sm:px-9 py-6 sm:py-8 text-center overflow-hidden">
                  {/* Subtle botanical floral watercolor corners inside the invitation */}
                  <img
                    src={FLORAL_CORNER}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none select-none absolute -top-5 -right-5 w-24 sm:w-32 opacity-70 floral-corner-blend -scale-x-100"
                  />
                  <img
                    src={FLORAL_CORNER}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none select-none absolute -bottom-5 -left-5 w-24 sm:w-32 opacity-70 floral-corner-blend -scale-y-100"
                  />

                  {/* Ornamental gold filigree corners */}
                  <CornerFiligree className="pointer-events-none absolute top-1.5 left-1.5 w-7 h-7 sm:w-9 sm:h-9" />
                  <CornerFiligree className="pointer-events-none absolute top-1.5 right-1.5 w-7 h-7 sm:w-9 sm:h-9 -scale-x-100" />
                  <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-7 h-7 sm:w-9 sm:h-9 -scale-y-100" />
                  <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-7 h-7 sm:w-9 sm:h-9 rotate-180" />

                  {/* Complete invitation typography */}
                  <div
                    className="relative z-10 flex flex-col items-center transition-opacity duration-200"
                    style={{ opacity: Math.max(0.18, roll.contentOpacity) }}
                  >
                    <LotusCrest className="w-12 sm:w-14 h-auto mb-3" />

                    <p className="font-script text-3xl sm:text-4xl text-[#B9955B] leading-tight">
                      Wedding Invitation
                    </p>

                    <p className="font-body text-xs sm:text-sm text-[#6E4950] mt-2 max-w-xs leading-relaxed">
                      With joyful hearts and the blessings of our families, we invite you to celebrate the wedding of
                    </p>

                    <DiamondRule className="w-40 my-4" tone="maroon" />

                    <h2 className="font-display font-semibold uppercase tracking-[0.14em] text-[#790F20] text-2xl sm:text-4xl leading-tight">
                      <span>ASHWIN</span>
                      <span className="font-script font-normal text-[#B9955B] text-3xl sm:text-4xl mx-2.5 align-middle lowercase">
                        &amp;
                      </span>
                      <span>HARITHA</span>
                    </h2>

                    <DiamondRule className="w-44 my-5" tone="gold" />

                    <div className="space-y-1.5">
                      <p className="font-display text-xl sm:text-2xl font-medium tracking-[0.1em] text-[#790F20]">
                        20 September 2027
                      </p>
                      <p className="font-display text-base sm:text-lg tracking-[0.18em] text-[#8F6E3A]">
                        {WEDDING_TIME_DISPLAY}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#B9955B]/30 w-full max-w-xs">
                      <p className="font-display text-lg sm:text-xl font-medium text-[#4A121C]">
                        {WEDDING_VENUE_NAME}, {WEDDING_VENUE_CITY}
                      </p>
                      <p className="font-body text-xs sm:text-sm text-[#76585C] mt-1">
                        Beach Road, West Hill &middot; Kerala
                      </p>
                    </div>

                    <p className="font-body italic text-xs sm:text-sm text-[#76585C] mt-4 max-w-xs">
                      Your presence and blessings are the greatest gift we could ask for.
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtle inner shadow creeping behind the moving lower cylinder */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
                style={{
                  background:
                    'linear-gradient(to top, rgba(94, 42, 34, 0.16), transparent)',
                  opacity: rollProgress < 0.96 ? 1 : 0,
                }}
              />
            </div>

            {/* Moving lower curled paper roller cylinder tracking the exact unrolled edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-20 will-change-transform"
              style={{
                top: `${roll.rollerProgress * 100}%`,
                transform: 'translateY(-48%)',
              }}
            >
              {/* Soft travelling shadow cast directly beneath the curled paper roll */}
              <div
                className="absolute inset-x-2 -bottom-4 h-6 rounded-full blur-md"
                style={{
                  background: 'rgba(74, 18, 28, 0.28)',
                  opacity: roll.shadowOpacity,
                }}
              />

              {/* Cylindrical rolled paper sheet with thin gold edge band */}
              <div className="relative flex items-center -mx-2 sm:-mx-4">
                <div className="w-4 sm:w-5 h-6 sm:h-7 rounded-l-full brass-finial border border-[#7D5E2B]/50 shrink-0 shadow-md" />
                <div
                  className="relative flex-1 rounded-full paper-cylinder border-y border-[#9E8264]/45 shadow-[0_8px_18px_rgba(74,18,28,0.22)] transition-all duration-75"
                  style={{
                    height: `${Math.round(28 - rollProgress * 10)}px`,
                  }}
                >
                  {/* Vertical burgundy silk ribbon wrap hint when tightly rolled */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 inset-y-0 w-9 bg-gradient-to-b from-[#5B0A17] via-[#8B1529] to-[#4E0814] transition-opacity duration-200 border-x border-[#B9955B]/60"
                    style={{
                      opacity: Math.max(0, 1 - rollProgress * 2.2),
                    }}
                  />
                  {/* Subtle top sheen highlight along paper curve */}
                  <div className="absolute inset-x-2 top-[22%] h-px bg-[#FFFDF8]/80 rounded-full" />
                </div>
                <div className="w-4 sm:w-5 h-6 sm:h-7 rounded-r-full brass-finial border border-[#7D5E2B]/50 shrink-0 shadow-md" />
              </div>

              {/* Tiny braided maroon silk tassel hanging off the moving lower roll */}
              <div
                className="absolute right-6 sm:right-9 top-full flex flex-col items-center origin-top"
                style={{
                  transform: `rotate(${roll.tasselSwayDeg}deg)`,
                  opacity: Math.max(0.2, 1 - rollProgress * 0.55),
                }}
              >
                <div className="w-px h-4 bg-[#790F20]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#B9955B] border border-[#790F20]" />
                <div className="w-2 h-6 bg-gradient-to-b from-[#790F20] to-[#4E0814] rounded-b-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle hairline progress indicator for the unroll */}
      <div className="relative z-10 mt-5 flex items-center gap-3">
        <div className="w-28 sm:w-36 h-px bg-[#B9955B]/30 overflow-hidden">
          <div
            className="h-full bg-[#790F20] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${Math.max(0.05, rollProgress)})` }}
          />
        </div>
        <span className="font-display tabular-nums text-[11px] tracking-[0.2em] uppercase text-[#76585C]">
          {Math.round(roll.revealPercent)}% unrolled
        </span>
      </div>
    </section>
  );
};
