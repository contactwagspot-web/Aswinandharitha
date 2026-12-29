import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DiamondRule } from './Ornaments';
import chandelierBanner from '../assets/images/chandelier_floral_banner_1798555152122.jpg';
import floralSpray from '../assets/images/floral_side_spray_1798555152824.jpg';

gsap.registerPlugin(ScrollTrigger);

const CHANDELIER_BANNER = chandelierBanner;
const FLORAL_SPRAY = floralSpray;

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
  driftMid: string;
  driftEnd: string;
  opacity: number;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 15, color: '#790F20', duration: '13s', delay: '-1s', driftMid: '30px', driftEnd: '-16px', opacity: 0.78 },
  { id: 2, left: '14%', size: 12, color: '#D9A1A5', duration: '11s', delay: '-4.2s', driftMid: '-24px', driftEnd: '18px', opacity: 0.85 },
  { id: 3, left: '23%', size: 16, color: '#8B1529', duration: '15s', delay: '-7.5s', driftMid: '22px', driftEnd: '-22px', opacity: 0.72 },
  { id: 4, left: '34%', size: 11, color: '#E3B6BA', duration: '12.5s', delay: '-2.8s', driftMid: '28px', driftEnd: '12px', opacity: 0.82 },
  { id: 5, left: '43%', size: 14, color: '#790F20', duration: '14s', delay: '-9.1s', driftMid: '-30px', driftEnd: '14px', opacity: 0.74 },
  { id: 6, left: '54%', size: 12, color: '#D9A1A5', duration: '10.8s', delay: '-5.6s', driftMid: '20px', driftEnd: '-26px', opacity: 0.8 },
  { id: 7, left: '63%', size: 17, color: '#8B1529', duration: '16s', delay: '-3.4s', driftMid: '-20px', driftEnd: '24px', opacity: 0.7 },
  { id: 8, left: '72%', size: 13, color: '#D9A1A5', duration: '12s', delay: '-8.2s', driftMid: '32px', driftEnd: '-14px', opacity: 0.84 },
  { id: 9, left: '81%', size: 15, color: '#790F20', duration: '13.5s', delay: '-0.8s', driftMid: '-28px', driftEnd: '-18px', opacity: 0.76 },
  { id: 10, left: '89%', size: 12, color: '#E3B6BA', duration: '11.4s', delay: '-6.5s', driftMid: '18px', driftEnd: '-24px', opacity: 0.8 },
  { id: 11, left: '29%', size: 13, color: '#8B1529', duration: '14.6s', delay: '-10.5s', driftMid: '-18px', driftEnd: '22px', opacity: 0.65 },
  { id: 12, left: '76%', size: 11, color: '#790F20', duration: '13.2s', delay: '-4.9s', driftMid: '24px', driftEnd: '-12px', opacity: 0.68 },
  { id: 13, left: '48%', size: 14, color: '#E3B6BA', duration: '15.2s', delay: '-12.1s', driftMid: '-22px', driftEnd: '18px', opacity: 0.72 },
  { id: 14, left: '19%', size: 10, color: '#D9A1A5', duration: '12.8s', delay: '-6.1s', driftMid: '26px', driftEnd: '-14px', opacity: 0.78 },
];

export const ChandelierFloralSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const chandelierRef = useRef<HTMLDivElement | null>(null);
  const leftSprayRef = useRef<HTMLImageElement | null>(null);
  const rightSprayRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (chandelierRef.current) {
        gsap.fromTo(
          chandelierRef.current,
          { y: -28 },
          {
            y: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }

      if (leftSprayRef.current) {
        gsap.to(leftSprayRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }

      if (rightSprayRef.current) {
        gsap.to(rightSprayRef.current, {
          y: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="Chandeliers and floral celebration atmosphere"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#FFFDF8]"
    >
      {/* Top hanging crystal chandeliers & burgundy floral garland with subtle parallax */}
      <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] overflow-hidden">
        <div
          ref={chandelierRef}
          className="relative w-full h-[112%] -top-[6%] will-change-transform"
        >
          <img
            src={CHANDELIER_BANNER}
            alt="Warm glowing crystal chandeliers suspended among burgundy and blush roses"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Soft breathing warm candlelight glow layered delicately over chandeliers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[22%] left-1/2 -translate-x-1/2 w-[68%] h-[58%] rounded-full animate-warm-glow"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(255, 224, 158, 0.42) 0%, rgba(255, 240, 200, 0) 68%)',
          }}
        />

        {/* Seamless ivory feather transition melting into the verse below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,253,248,0) 0%, rgba(255,253,248,0.88) 68%, #FFFDF8 100%)',
          }}
        />
      </div>

      {/* Natural falling burgundy & soft blush rose petals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      >
        {PETALS.map((petal) => (
          <div
            key={petal.id}
            className="absolute -top-6 animate-petal"
            style={
              {
                left: petal.left,
                '--petal-duration': petal.duration,
                '--petal-delay': petal.delay,
                '--petal-drift-mid': petal.driftMid,
                '--petal-drift-end': petal.driftEnd,
              } as React.CSSProperties
            }
          >
            <svg
              width={petal.size}
              height={petal.size * 1.18}
              viewBox="0 0 20 24"
              fill="none"
              style={{ opacity: petal.opacity }}
            >
              <path
                d="M10 1C15 4 19 9.5 17.5 16C16.2 21.5 12 23 10 23C8 23 3.8 21.5 2.5 16C1 9.5 5 4 10 1Z"
                fill={petal.color}
              />
              <path
                d="M10 3.5C12.2 7.5 12 13 10 20"
                stroke="rgba(255,253,248,0.28)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Centered floral atmosphere interlude framed by vertical cascading rose sprays */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-28">
        <img
          ref={leftSprayRef}
          src={FLORAL_SPRAY}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="hidden md:block pointer-events-none select-none absolute left-0 lg:left-4 -top-10 w-40 lg:w-52 opacity-92 floral-cutout-blend"
        />
        <img
          ref={rightSprayRef}
          src={FLORAL_SPRAY}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="hidden md:block pointer-events-none select-none absolute right-0 lg:right-4 -top-6 w-40 lg:w-52 opacity-92 floral-cutout-blend -scale-x-100"
        />

        <div className="max-w-xl mx-auto text-center py-6">
          <p className="font-script text-3xl sm:text-4xl text-[#B9955B]">
            Two Souls, One Celebration
          </p>
          <DiamondRule className="w-40 mx-auto my-5" tone="gold" />
          <blockquote className="font-display italic text-2xl sm:text-3xl leading-snug text-[#790F20] text-balance">
            “In every flower, every lamp lit in grace, and every familiar smile gathered together, begins our forever.”
          </blockquote>
          <p className="font-body text-sm text-[#76585C] mt-5 leading-relaxed">
            Join us beneath the chandelier glow in Calicut as we exchange vows surrounded by the warmth of family, music, and tradition.
          </p>
        </div>
      </div>
    </section>
  );
};
