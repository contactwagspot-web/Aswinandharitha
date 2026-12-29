import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { WEBP_FRAME_COUNT, getIntroFramePath } from '../utils/weddingMath';
import { resolvePublicAsset } from '../utils/assetUrl';
import floralCorner from '../assets/images/floral_corner_burgundy_1798555149912.jpg';

gsap.registerPlugin(ScrollTrigger);

const FRAME_URLS: string[] = Array.from({ length: WEBP_FRAME_COUNT }, (_, i) =>
  resolvePublicAsset(getIntroFramePath(i))
);

/**
 * Progressive preload order:
 * 1) Frame 0 & final frame immediately
 * 2) Coarse keyframes (every 8th frame) so fast scrolling is immediately smooth
 * 3) Mid-resolution keyframes (every 4th, then every 2nd)
 * 4) Remaining frames for buttery 1:1 scrubbing
 */
function buildPreloadOrder(count: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const add = (i: number) => {
    if (i >= 0 && i < count && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };

  add(0);
  add(count - 1);
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < count; i += step) {
      add(i);
    }
  }
  return order;
}

/**
 * Full-screen edge-to-edge GSAP ScrollTrigger frame-sequence canvas.
 * - Strictly scroll-controlled (never auto-plays like a video).
 * - Renders the exact 96 frames extracted from the uploaded WebP at maximum clarity.
 * - On desktop widescreen, extends the exact ivory paper tone, soft ambient frame bleed,
 *   and delicate maroon center hairline edge-to-edge so there are zero pillar seams
 *   and zero cropped letters or florals.
 * - On portrait mobile, fills 100% edge-to-edge seamlessly.
 */
export const WebpIntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const wingLineRef = useRef<HTMLDivElement | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: WEBP_FRAME_COUNT }, () => null)
  );
  const loadedFlagsRef = useRef<boolean[]>(
    Array.from({ length: WEBP_FRAME_COUNT }, () => false)
  );
  const lastDrawnFrameRef = useRef<number>(-1);
  const desiredFrameRef = useRef<number>(0);

  const drawFrameFullScreen = (img: HTMLImageElement, index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = canvas.clientWidth || window.innerWidth;
    const vh = canvas.clientHeight || window.innerHeight;
    const targetW = Math.round(vw * dpr);
    const targetH = Math.round(vh * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const imgAspect = img.naturalWidth / img.naturalHeight; // 720 / 1280 = 0.5625
    const viewAspect = vw / vh;

    // 1. Exact warm-ivory paper base matching the real RGB edge values of the frames
    const bgGrad = ctx.createLinearGradient(0, 0, vw, vh);
    bgGrad.addColorStop(0, '#F5F2EC');
    bgGrad.addColorStop(0.5, '#F6F3ED');
    bgGrad.addColorStop(1, '#F2EEE6');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, vw, vh);

    if (viewAspect <= imgAspect * 1.18) {
      // Portrait / narrow tablet / mobile: true 100% edge-to-edge full-screen cover
      const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = (vw - drawW) / 2;
      const drawY = (vh - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
      // Widescreen desktop: clean pure ivory paper filling 100% of screen (zero blurry text ghosts)
      const drawH = vh;
      const drawW = drawH * imgAspect;
      const drawX = (vw - drawW) / 2;
      const drawY = 0;

      // Subtle pure-ivory radial warmth centered behind the artwork
      const glow = ctx.createRadialGradient(
        vw / 2,
        vh / 2,
        drawW * 0.35,
        vw / 2,
        vh / 2,
        vw * 0.6
      );
      glow.addColorStop(0, '#F7F4EE');
      glow.addColorStop(1, '#F3EFE7');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, vw, vh);

      // Draw crisp full-clarity frame untouched so every letter and rose petal stays razor-sharp
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }

    ctx.restore();
    lastDrawnFrameRef.current = index;
  };

  const findNearestLoaded = (target: number): number => {
    const flags = loadedFlagsRef.current;
    if (flags[target]) return target;
    for (let offset = 1; offset < WEBP_FRAME_COUNT; offset++) {
      if (target - offset >= 0 && flags[target - offset]) return target - offset;
      if (target + offset < WEBP_FRAME_COUNT && flags[target + offset]) return target + offset;
    }
    return -1;
  };

  const renderFrame = (index: number, force = false) => {
    const clamped = Math.max(0, Math.min(WEBP_FRAME_COUNT - 1, Math.round(index)));
    desiredFrameRef.current = clamped;
    const nearest = findNearestLoaded(clamped);
    if (nearest === -1) return;
    const img = imagesRef.current[nearest];
    if (img && (force || nearest !== lastDrawnFrameRef.current || lastDrawnFrameRef.current === -1)) {
      drawFrameFullScreen(img, nearest);
    }
  };

  // Progressive image-sequence loader (instant frame 0, then keyframes, then all 96 frames)
  useEffect(() => {
    let cancelled = false;
    const order = buildPreloadOrder(WEBP_FRAME_COUNT);
    let cursor = 0;
    let completed = 0;
    const CONCURRENCY = 6;

    const loadSingle = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.referrerPolicy = 'no-referrer';
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[idx] = img;
          loadedFlagsRef.current[idx] = true;
          completed += 1;
          setLoadedCount(completed);

          if (
            idx === 0 ||
            idx === desiredFrameRef.current ||
            Math.abs(idx - desiredFrameRef.current) <
              Math.abs(lastDrawnFrameRef.current - desiredFrameRef.current)
          ) {
            renderFrame(desiredFrameRef.current, idx === 0);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = FRAME_URLS[idx];
      });

    const run = async () => {
      await loadSingle(order[0]);
      cursor = 1;

      const worker = async () => {
        while (!cancelled && cursor < order.length) {
          const nextIdx = order[cursor++];
          await loadSingle(nextIdx);
        }
      };

      await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
    };

    void run();

    const handleResize = () => renderFrame(desiredFrameRef.current, true);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Pure GSAP ScrollTrigger pinning + frame-by-frame timeline scrubbing
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const progressBar = progressBarRef.current;
    const cue = cueRef.current;
    const wingLine = wingLineRef.current;
    if (!section || !canvas) return;

    const playhead = { frame: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollProgress(p);

            if (progressBar) {
              gsap.set(progressBar, { scaleX: p, transformOrigin: 'left center' });
            }

            if (cue) {
              gsap.set(cue, {
                opacity: Math.max(0, 1 - p * 8),
                y: p * 18,
              });
            }

            if (wingLine) {
              // Perfectly aligned with Frame 0 Ganesha divider, fades smoothly as the couple's name emerges
              gsap.set(wingLine, {
                opacity: Math.max(0, 1 - p * 4.5),
              });
            }
          },
        },
      });

      // Scrub exact frames 0 → 95 across the main scroll timeline
      tl.to(
        playhead,
        {
          frame: WEBP_FRAME_COUNT - 1,
          duration: 0.94,
          ease: 'none',
          onUpdate: () => {
            const idx = Math.round(playhead.frame);
            setCurrentFrame(idx);
            renderFrame(idx);
          },
        },
        0
      );

      // Gentle fade handoff into the Bride & Groom Hero section
      tl.to(
        canvas,
        {
          opacity: 0.92,
          ease: 'power1.in',
          duration: 0.06,
        },
        0.94
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSkipIntro = () => {
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Scroll-controlled full-screen wedding opening animation for Ashwin and Haritha"
      data-testid="webp-intro-section"
      data-frame={currentFrame}
      data-total-frames={WEBP_FRAME_COUNT}
      data-loaded-frames={loadedCount}
      data-progress={scrollProgress.toFixed(3)}
      className="relative w-full h-[100svh] overflow-hidden select-none bg-[#F5F2EC]"
    >
      {/* True full-screen edge-to-edge canvas driven strictly by GSAP ScrollTrigger */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Ashwin and Haritha wedding blessing scroll animation"
        data-testid="webp-intro-canvas"
        className="absolute inset-0 w-full h-full block"
      />

      {/* Widescreen-only continuous delicate maroon hairline extending edge-to-edge seamlessly */}
      <div
        ref={wingLineRef}
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 items-center justify-between z-10"
      >
        <div
          className="h-px w-[34%]"
          style={{
            background: 'linear-gradient(to right, transparent 0%, rgba(121, 15, 32, 0.35) 35%, rgba(121, 15, 32, 0.85) 100%)',
          }}
        />
        <div
          className="h-px w-[34%]"
          style={{
            background: 'linear-gradient(to left, transparent 0%, rgba(121, 15, 32, 0.35) 35%, rgba(121, 15, 32, 0.85) 100%)',
          }}
        />
      </div>

      {/* Widescreen-only delicate burgundy rose corners framing the outer edges */}
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden lg:block pointer-events-none select-none absolute -top-8 -left-8 w-64 xl:w-80 opacity-75 floral-corner-blend z-10"
      />
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden lg:block pointer-events-none select-none absolute -bottom-8 -right-8 w-64 xl:w-80 opacity-75 floral-corner-blend rotate-180 z-10"
      />

      {/* Subtle scroll instruction cue — fades out immediately on first scroll */}
      <div
        ref={cueRef}
        className="absolute bottom-5 inset-x-0 z-20 flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <span className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#790F20]/90 bg-[#FFFDF8]/82 backdrop-blur-sm px-4 py-1.5 rounded-sm border border-[#B9955B]/35">
          Scroll to animate
        </span>
        <ChevronDown className="w-4 h-4 text-[#790F20] animate-cue-float" aria-hidden="true" />
      </div>

      {/* Discreet minimal Skip Intro control */}
      <button
        type="button"
        onClick={handleSkipIntro}
        className="absolute top-5 right-6 z-30 text-xs font-display tracking-[0.2em] uppercase text-[#790F20]/80 hover:text-[#790F20] bg-[#FFFDF8]/70 hover:bg-[#FFFDF8]/92 backdrop-blur-sm px-3.5 py-2 rounded-sm border border-[#B9955B]/30 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B9955B]"
      >
        Skip Intro
      </button>

      {/* Hairline champagne-gold scroll progress bar */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#B9955B]/20 z-20 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0"
          style={{
            background: 'linear-gradient(to right, #B9955B, #790F20, #B9955B)',
          }}
        />
      </div>
    </section>
  );
};
