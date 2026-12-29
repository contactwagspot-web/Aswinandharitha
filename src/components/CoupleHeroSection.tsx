import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  WEDDING_DATE_DISPLAY,
  computeCountdown,
  padTwo,
  type CountdownValues,
} from '../utils/weddingMath';
import { DiamondRule, MandalaHalo } from './Ornaments';
import coupleImage from '../assets/images/bride_groom_portrait_1798555151385.jpg';
import floralCorner from '../assets/images/floral_corner_burgundy_1798555149912.jpg';

gsap.registerPlugin(ScrollTrigger);

const COUPLE_IMAGE = coupleImage;
const FLORAL_CORNER = floralCorner;

export const CoupleHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [countdown, setCountdown] = useState<CountdownValues>(() => computeCountdown(Date.now()));
  const [imgFailed, setImgFailed] = useState(false);

  // Live 1-second countdown ticker
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown(Date.now()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Gentle scroll reveal & subtle depth parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 36, opacity: 0.92, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        );

        gsap.to(portraitRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 24, opacity: 0.9 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 74%',
              once: true,
            },
          }
        );
      }

      gsap.to('.hero-floral-parallax', {
        y: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const timerUnits = [
    { label: 'Days', value: String(countdown.days) },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Ashwin and Haritha wedding announcement"
      className="relative w-full min-h-[100svh] flex flex-col justify-center overflow-hidden bg-[#FFFDF8] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-24 px-5 sm:px-8"
    >
      {/* Subtle ivory-to-warm-cream vignette matching the invitation palette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 42%, #FFFDF8 0%, #FAF5EC 70%, #F4ECDF 100%)',
        }}
      />

      {/* Delicate top-left burgundy & blush floral cluster */}
      <img
        src={FLORAL_CORNER}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-floral-parallax pointer-events-none select-none absolute -top-6 -left-6 w-48 sm:w-64 lg:w-80 opacity-95 floral-corner-blend"
      />

      {/* Mirrored bottom-right floral cluster for balanced botanical framing */}
      <img
        src={FLORAL_CORNER}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hero-floral-parallax pointer-events-none select-none absolute -bottom-8 -right-8 w-44 sm:w-60 lg:w-72 opacity-85 floral-corner-blend rotate-180"
      />

      {/* Subtle hairline champagne-gold editorial outer frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#B9955B]/25"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        {/* Balanced realistic bride & groom cutout portrait on seamless ivory */}
        <div
          ref={portraitRef}
          className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] aspect-[3/4] flex items-center justify-center">
            {/* Soft geometric mandala ring behind the couple */}
            <MandalaHalo className="absolute inset-0 w-[112%] h-[112%] -left-[6%] -top-[6%] pointer-events-none opacity-85" />

            {/* Soft warm halo so the studio portrait background fuses seamlessly into #FFFDF8 */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 48%, rgba(248, 241, 232, 0.72) 0%, rgba(255, 253, 248, 0) 72%)',
              }}
            />

            {!imgFailed ? (
              <img
                src={COUPLE_IMAGE}
                alt="Ashwin and Haritha dressed in traditional ivory sherwani and deep maroon Kanjeevaram bridal saree"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="relative z-10 w-full h-full object-contain object-bottom portrait-cutout-mask mix-blend-multiply contrast-[1.03] brightness-[1.04]"
              />
            ) : (
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center border border-[#B9955B]/40 bg-[#F8F1E8]/60 p-8 text-center">
                <span className="font-script text-4xl text-[#790F20]">A &amp; H</span>
                <span className="font-display text-sm tracking-[0.2em] uppercase text-[#76585C] mt-2">
                  20 September 2027
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Equal-prominence couple typography & live countdown */}
        <div
          ref={headingRef}
          className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center text-center"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#8F6E3A] mb-5">
            With the blessings of our families
          </p>

          {/* Both names share identical font family, size, weight, tracking, and visual weight */}
          <h1 className="flex flex-col items-center justify-center text-[#790F20]">
            <span className="font-display font-medium uppercase tracking-[0.16em] leading-[1.05] text-[clamp(2.85rem,6vw,4.75rem)]">
              ASHWIN
            </span>
            <span
              className="font-script text-[#B9955B] text-[clamp(2.4rem,4.5vw,3.4rem)] leading-none my-1 sm:my-1.5 select-none"
              aria-label="and"
            >
              &amp;
            </span>
            <span className="font-display font-medium uppercase tracking-[0.16em] leading-[1.05] text-[clamp(2.85rem,6vw,4.75rem)]">
              HARITHA
            </span>
          </h1>

          <p className="font-script text-3xl sm:text-4xl text-[#8B1529]/90 mt-4 leading-tight">
            A Wedding Celebration
          </p>

          <DiamondRule className="w-full max-w-xs my-6" tone="gold" />

          <p className="font-display text-lg sm:text-xl font-medium tracking-[0.24em] text-[#4A121C]">
            {WEDDING_DATE_DISPLAY}
          </p>
          <p className="font-body text-sm text-[#76585C] mt-1.5">
            Grand Palace Auditorium &middot; Calicut
          </p>

          {/* Live animated countdown timer — clean typographic hairline layout, zero heavy pill boxes */}
          <div
            className="mt-9 w-full max-w-md pt-6 border-t border-b border-[#B9955B]/35 py-5"
            aria-label="Countdown to the wedding ceremony"
            data-testid="wedding-countdown"
          >
            {countdown.isPast ? (
              <p className="font-display italic text-xl text-[#790F20]">
                Today we celebrate the union of Ashwin &amp; Haritha.
              </p>
            ) : (
              <div className="grid grid-cols-4 divide-x divide-[#B9955B]/25">
                {timerUnits.map((unit) => (
                  <div key={unit.label} className="flex flex-col items-center px-2">
                    <span
                      key={`${unit.label}-${unit.value}`}
                      className="font-display tabular-nums text-3xl sm:text-4xl font-medium text-[#790F20] leading-none animate-digit-tick"
                    >
                      {unit.value}
                    </span>
                    <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#76585C] mt-2">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <a
            href="#invitation"
            className="mt-8 inline-flex items-center justify-center px-7 py-3 bg-[#790F20] hover:bg-[#8B1529] text-[#FFFDF8] font-display text-sm tracking-[0.2em] uppercase rounded-sm transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#B9955B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
          >
            Open Invitation
          </a>
        </div>
      </div>
    </section>
  );
};
