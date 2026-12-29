/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingNav } from './components/FloatingNav';
import { CoupleHeroSection } from './components/CoupleHeroSection';
import { RollingInvitationSection } from './components/RollingInvitationSection';
import { ChandelierFloralSection } from './components/ChandelierFloralSection';
import { DetailsRsvpSection } from './components/DetailsRsvpSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      void document.fonts.ready.then(refresh);
    }

    const timer = window.setTimeout(refresh, 350);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FFFDF8] text-[#3A1219] overflow-x-clip">
      <FloatingNav />
      <main>
        <CoupleHeroSection />
        <RollingInvitationSection />
        <ChandelierFloralSection />
        <DetailsRsvpSection />
      </main>
    </div>
  );
}
