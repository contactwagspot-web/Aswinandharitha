import React from 'react';

interface DividerProps {
  className?: string;
  tone?: 'gold' | 'maroon';
}

/**
 * Horizontal hairline divider with diamond accent inspired by the uploaded Ganesha WebP intro.
 */
export const DiamondRule: React.FC<DividerProps> = ({ className = '', tone = 'gold' }) => {
  const stroke = tone === 'maroon' ? '#790F20' : '#B9955B';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 max-w-28"
        style={{
          background: `linear-gradient(to left, ${stroke}, transparent)`,
        }}
      />
      <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="shrink-0">
        <path d="M10 1L14 6L10 11L6 6L10 1Z" stroke={stroke} strokeWidth="1" />
        <path d="M10 3.5L11.8 6L10 8.5L8.2 6L10 3.5Z" fill={stroke} />
        <circle cx="2" cy="6" r="1" fill={stroke} />
        <circle cx="18" cy="6" r="1" fill={stroke} />
      </svg>
      <span
        className="h-px flex-1 max-w-28"
        style={{
          background: `linear-gradient(to right, ${stroke}, transparent)`,
        }}
      />
    </div>
  );
};

/**
 * Delicate lotus crest for the top of the physical rolling invitation card.
 */
export const LotusCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="56"
    height="32"
    viewBox="0 0 56 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M28 4C24.5 11.5 23 17 28 24C33 17 31.5 11.5 28 4Z"
      stroke="#790F20"
      strokeWidth="1.2"
      fill="rgba(217,161,165,0.22)"
    />
    <path
      d="M28 24C21.5 22 17 17 15 10.5C20 11.5 24 15.5 28 24Z"
      stroke="#790F20"
      strokeWidth="1.1"
      fill="rgba(185,149,91,0.12)"
    />
    <path
      d="M28 24C34.5 22 39 17 41 10.5C36 11.5 32 15.5 28 24Z"
      stroke="#790F20"
      strokeWidth="1.1"
      fill="rgba(185,149,91,0.12)"
    />
    <path
      d="M28 24C19.5 24.5 12.5 21 8.5 16C14.5 15.8 20.5 18.8 28 24Z"
      stroke="#B9955B"
      strokeWidth="1"
    />
    <path
      d="M28 24C36.5 24.5 43.5 21 47.5 16C41.5 15.8 35.5 18.8 28 24Z"
      stroke="#B9955B"
      strokeWidth="1"
    />
    <circle cx="28" cy="27.5" r="1.6" fill="#B9955B" />
    <path d="M16 27.5H24" stroke="#B9955B" strokeWidth="0.9" />
    <path d="M32 27.5H40" stroke="#B9955B" strokeWidth="0.9" />
  </svg>
);

/**
 * Corner gold filigree used on all four corners of the unrolled invitation card.
 */
export const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="38"
    height="38"
    viewBox="0 0 38 38"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path d="M2 36V8C2 4.686 4.686 2 8 2H36" stroke="#B9955B" strokeWidth="1.2" />
    <path d="M6 32V11C6 8.239 8.239 6 11 6H32" stroke="#B9955B" strokeWidth="0.7" strokeOpacity="0.75" />
    <path d="M10 10L14 6M10 10L6 14" stroke="#790F20" strokeWidth="0.9" strokeOpacity="0.7" />
    <circle cx="10" cy="10" r="1.7" fill="#790F20" fillOpacity="0.85" />
  </svg>
);

/**
 * Faint geometric lotus mandala ring framing the hero portrait on warm ivory.
 */
export const MandalaHalo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="200" cy="200" r="184" stroke="#B9955B" strokeWidth="0.7" strokeOpacity="0.32" />
    <circle cx="200" cy="200" r="168" stroke="#790F20" strokeWidth="0.5" strokeOpacity="0.18" strokeDasharray="3 6" />
    <circle cx="200" cy="200" r="146" stroke="#B9955B" strokeWidth="0.7" strokeOpacity="0.28" />
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16;
      return (
        <g key={i} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 18C207 32 208 42 200 54C192 42 193 32 200 18Z"
            stroke="#B9955B"
            strokeWidth="0.7"
            strokeOpacity="0.34"
          />
          <circle cx="200" cy="12" r="1.4" fill="#B9955B" fillOpacity="0.38" />
        </g>
      );
    })}
  </svg>
);
