import { useId } from 'react';

interface MRMonogramProps {
  size?: number;
  className?: string;
  variant?: 'card' | 'badge' | 'mark';
}

/**
 * Pixel-accurate vector recreation of the visiting card's luxury Didone serif "MR"
 * monogram with the sweeping 5-leaf botanical gold sprig on the left and exact
 * sampled Satin Champagne Gold (#FDECBE -> #E9BC82 -> #D9A96D -> #B1884E) on
 * Deep Royal Navy (#122541 -> #0A182D).
 */
export function MRMonogram({
  size = 160,
  className = '',
  variant = 'badge',
}: MRMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const goldGrad = `mr-gold-${uid}`;
  const goldRim = `mr-rim-${uid}`;
  const goldHi = `mr-hi-${uid}`;
  const navyBg = `mr-navy-${uid}`;
  const cornerNavy = `mr-corner-${uid}`;
  const dotPattern = `mr-dots-${uid}`;
  const glowId = `mr-glow-${uid}`;

  // Shared exact Didone "MR" + Botanical Leaf Sprig paths inside a 320x140 coordinate box
  const renderLogoGlyphs = () => (
    <g filter={`url(#${glowId})`}>
      {/* Botanical Gold Vine Stem growing seamlessly from M's bottom-left serif */}
      <path
        d="M92 128 C72 130 56 123 44 108 C35 96 34 78 36 58 C37 46 35 37 32 28"
        stroke={`url(#${goldGrad})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Leaf 1: Top upright flame leaf */}
      <path
        d="M32 45 C26 35 28 21 33 16 C37 23 37 36 32 45 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Leaf 2: Upper-right inward leaf */}
      <path
        d="M36 62 C41 51 50 43 58 41 C54 51 46 59 36 62 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Leaf 3: Middle-left sweeping outward leaf */}
      <path
        d="M34 76 C21 76 11 69 7 61 C18 61 28 67 34 76 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Leaf 4: Middle-right upward leaf tucked beside M stem */}
      <path
        d="M42 96 C48 84 58 75 68 72 C65 84 54 94 42 96 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Leaf 5: Lower-left graceful outward leaf */}
      <path
        d="M46 112 C33 116 21 112 16 104 C27 102 39 105 46 112 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Classic High-Contrast Didone "M" */}
      {/* Top-left serif + thin vertical stem + bottom-left bracketed serif */}
      <path
        d="M90 10 H121 L121 12.6 C113 12.6 108 15 108 21 V119 C108 125 113 127.4 123 127.4 V130 H89 V127.4 C99 127.4 104.5 125 104.5 119 V21 C104.5 15 99 12.6 90 12.6 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Bold left diagonal of M + hairline right diagonal meeting at sharp V apex */}
      <path
        d="M107 10 H122 L160.5 114 L199 10 H202.5 L158.5 129 H155.8 L107 15 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Shared Bold Vertical Pillar (Right of M + Spine of R) with Didone serifs */}
      <path
        d="M192 10 H214 V127.4 H230 V130 H182 V127.4 C193 127.4 198.5 125 198.5 119 V18 C198.5 14 195 12.6 192 12.6 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Classic Didone "R" Upper Bowl (thin top/bottom joins, bold outer belly) */}
      <path
        d="M210 10 H247 C273 10 286 22 286 40 C286 58 272 70 247 70 H210 V66.8 H243 C259 66.8 269 57 269 40 C269 23 259 13.4 243 13.4 H210 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Classic Didone "R" Bold Diagonal Leg & Crisp Horizontal Foot Serif */}
      <path
        d="M233 68 H253 L294 123 C297 126.5 301 127.4 309 127.4 V130 H276 V127.4 C281 127.4 282 125.5 279 121.5 L238 69 Z"
        fill={`url(#${goldGrad})`}
      />

      {/* Subtle Satin Catchlight Accent */}
      <path
        d="M122 12 L159 112 M212 12 H247 C266 12 278 20 282 32"
        stroke={`url(#${goldHi})`}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );

  if (variant === 'card') {
    const width = size;
    const height = Math.round(size * 0.6);

    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 420 252"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="MR Visiting Card Botanical Gold Logo"
      >
        <defs>
          <radialGradient id={navyBg} cx="50%" cy="42%" r="72%">
            <stop offset="0%" stopColor="#173157" />
            <stop offset="55%" stopColor="#122541" />
            <stop offset="100%" stopColor="#091629" />
          </radialGradient>

          <linearGradient id={cornerNavy} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#193660" />
            <stop offset="100%" stopColor="#0D1E37" />
          </linearGradient>

          <pattern id={dotPattern} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="#E9BC82" fillOpacity="0.14" />
          </pattern>

          <linearGradient id={goldGrad} x1="20" y1="10" x2="295" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDECBE" />
            <stop offset="28%" stopColor="#F2D396" />
            <stop offset="58%" stopColor="#E9BC82" />
            <stop offset="82%" stopColor="#D9A96D" />
            <stop offset="100%" stopColor="#B1884E" />
          </linearGradient>

          <linearGradient id={goldRim} x1="0" y1="0" x2="420" y2="252" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDECBE" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#D9A96D" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B1884E" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id={goldHi} x1="110" y1="10" x2="290" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDECBE" stopOpacity="0" />
          </linearGradient>

          <filter id={glowId} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#040B16" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Visiting Card Surface */}
        <rect
          x="2"
          y="2"
          width="416"
          height="248"
          rx="18"
          fill={`url(#${navyBg})`}
          stroke={`url(#${goldRim})`}
          strokeWidth="1.5"
        />

        {/* Top-Left Geometric Corner Facet + Stepped Gold Line (Matching Visiting Card) */}
        <path d="M2 2 H132 L82 40 L2 104 Z" fill={`url(#${cornerNavy})`} />
        <path d="M2 2 H132 L82 40 L2 104 Z" fill={`url(#${dotPattern})`} />
        <path
          d="M2 118 L86 52 L98 48 L150 2"
          stroke={`url(#${goldGrad})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Bottom-Right Geometric Corner Facet + Stepped Gold Line */}
        <path d="M418 250 H288 L338 212 L418 148 Z" fill={`url(#${cornerNavy})`} />
        <path d="M418 250 H288 L338 212 L418 148 Z" fill={`url(#${dotPattern})`} />
        <path
          d="M270 250 L322 204 L334 200 L418 134"
          stroke={`url(#${goldGrad})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Centered Exact "MR" + Botanical Leaf Sprig */}
        <g transform="translate(52, 42) scale(0.98)">{renderLogoGlyphs()}</g>

        {/* Signature Diamond-Center Horizontal Rule */}
        <line x1="128" y1="202" x2="196" y2="202" stroke={`url(#${goldGrad})`} strokeWidth="1.1" strokeOpacity="0.8" />
        <rect x="206.5" y="198.5" width="7" height="7" transform="rotate(45 210 202)" fill={`url(#${goldGrad})`} />
        <line x1="224" y1="202" x2="292" y2="202" stroke={`url(#${goldGrad})`} strokeWidth="1.1" strokeOpacity="0.8" />
      </svg>
    );
  }

  if (variant === 'mark') {
    const width = Math.round(size * 2.1);
    return (
      <svg
        width={width}
        height={size}
        viewBox="0 0 320 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="MR Botanical Gold Monogram"
      >
        <defs>
          <linearGradient id={goldGrad} x1="20" y1="10" x2="295" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDECBE" />
            <stop offset="28%" stopColor="#F2D396" />
            <stop offset="58%" stopColor="#E9BC82" />
            <stop offset="82%" stopColor="#D9A96D" />
            <stop offset="100%" stopColor="#B1884E" />
          </linearGradient>
          <linearGradient id={goldHi} x1="110" y1="10" x2="290" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDECBE" stopOpacity="0" />
          </linearGradient>
          <filter id={glowId} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#040B16" floodOpacity="0.45" />
          </filter>
        </defs>
        {renderLogoGlyphs()}
      </svg>
    );
  }

  // Default "badge": Sleek wide rounded navy crest for Navbar, Footer & Admin Header
  const width = Math.round(size * 1.65);
  const height = size;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 264 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MR Botanical Gold Crest"
    >
      <defs>
        <radialGradient id={navyBg} cx="42%" cy="35%" r="80%">
          <stop offset="0%" stopColor="#173157" />
          <stop offset="60%" stopColor="#122541" />
          <stop offset="100%" stopColor="#091629" />
        </radialGradient>
        <linearGradient id={goldRim} x1="0" y1="0" x2="264" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDECBE" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#D9A96D" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#B1884E" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={goldGrad} x1="20" y1="10" x2="295" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDECBE" />
          <stop offset="28%" stopColor="#F2D396" />
          <stop offset="58%" stopColor="#E9BC82" />
          <stop offset="82%" stopColor="#D9A96D" />
          <stop offset="100%" stopColor="#B1884E" />
        </linearGradient>
        <linearGradient id={goldHi} x1="110" y1="10" x2="290" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FDECBE" stopOpacity="0" />
        </linearGradient>
        <filter id={glowId} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#040B16" floodOpacity="0.5" />
        </filter>
      </defs>

      <rect
        x="3"
        y="3"
        width="258"
        height="154"
        rx="24"
        fill={`url(#${navyBg})`}
        stroke={`url(#${goldRim})`}
        strokeWidth="2.4"
      />
      {/* Corner Gold Stepped Accents */}
      <path d="M4 58 L58 4" stroke={`url(#${goldGrad})`} strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
      <path d="M206 156 L260 102" stroke={`url(#${goldGrad})`} strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />

      {/* Crisp Exact MR + Botanical Leaf Sprig */}
      <g transform="translate(18, 28) scale(0.73)">{renderLogoGlyphs()}</g>
    </svg>
  );
}
