/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingNav } from './components/FloatingNav';
import { WebpIntroSection } from './components/WebpIntroSection';
import { CoupleHeroSection } from './components/CoupleHeroSection';
import { RollingInvitationSection } from './components/RollingInvitationSection';
import { ChandelierFloralSection } from './components/ChandelierFloralSection';
import { DetailsRsvpSection } from './components/DetailsRsvpSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Allow direct deep-jump past intro with ?autostart=1
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const hero = document.getElementById('hero');
      if (hero) {
        window.requestAnimationFrame(() => {
          hero.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    }

    // Refresh ScrollTrigger measurements after webfonts and images finish loading
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      void document.fonts.ready.then(refresh);
    }

    const timer = window.setTimeout(refresh, 450);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FFFDF8] text-[#3A1219] overflow-x-clip">
      <FloatingNav />
      <main>
        <WebpIntroSection />
        <CoupleHeroSection />
        <RollingInvitationSection />
        <ChandelierFloralSection />
        <DetailsRsvpSection />
      </main>
    </div>
  );
}
