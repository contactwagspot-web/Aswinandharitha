import React, { useEffect, useState } from 'react';

interface FloatingNavProps {
  onNavigate?: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Couple' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'details', label: 'Details' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div
        className={`transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-[#FFFDF8]/95 backdrop-blur-md border-[#B9955B]/30'
            : 'bg-[#FFFDF8]/80 backdrop-blur-sm border-[#B9955B]/15'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="font-display text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#790F20] whitespace-nowrap shrink-0"
          >
            Ashwin &amp; Haritha
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm text-[#5C2630]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#790F20] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#B9955B] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#rsvp"
            onClick={(e) => handleLinkClick(e, 'rsvp')}
            className="inline-flex items-center justify-center px-5 py-2 text-xs sm:text-sm font-medium tracking-[0.08em] text-[#FFFDF8] bg-[#790F20] hover:bg-[#8B1529] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#B9955B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
          >
            RSVP
          </a>
        </div>
      </div>
    </header>
  );
};
