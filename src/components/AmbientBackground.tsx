import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#FDFBF7]"
    >
      {/* Subtle sunlit ivory base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 65% at 50% 0%, #FFFFFF 0%, #FDFBF7 55%, #F6F0E4 100%)',
        }}
      />

      {/* Top-right warm champagne & sunlit gold bloom */}
      <div
        className="ambient-orb-1 absolute -top-32 -right-24 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(244,238,221,0.95) 0%, rgba(198,166,110,0.16) 45%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Mid-left luminous pearl-white & soft beige glow */}
      <div
        className="ambient-orb-2 absolute top-[28%] -left-36 w-[480px] h-[480px] sm:w-[640px] sm:h-[640px] rounded-full blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(230,221,202,0.55) 48%, rgba(253,251,247,0) 76%)',
        }}
      />

      {/* Lower-right warm golden-sand shimmer */}
      <div
        className="ambient-orb-3 absolute bottom-[-140px] right-[8%] w-[500px] h-[500px] sm:w-[680px] sm:h-[680px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(244,238,221,0.9) 0%, rgba(118,85,28,0.09) 42%, rgba(255,255,255,0) 74%)',
        }}
      />

      {/* Gentle sweeping silk light ribbon */}
      <div
        className="ambient-sheen absolute inset-y-0 -left-1/3 w-[160%] opacity-45"
        style={{
          background:
            'linear-gradient(112deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.85) 48%, rgba(244,238,221,0.35) 56%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Minimal slow-breathing botanical/water-ripple SVG rings */}
      <svg
        className="ambient-rings absolute top-16 right-[-8%] w-[620px] h-[620px] text-[#76551C]/[0.06]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="0.8" />
        <circle
          cx="200"
          cy="200"
          r="145"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="6 8"
        />
        <circle cx="200" cy="200" r="102" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      <svg
        className="ambient-rings-reverse absolute bottom-12 left-[-6%] w-[520px] h-[520px] text-[#76551C]/[0.05]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="0.8" />
        <path
          d="M200 45C245 105 272 158 272 212C272 272 240 318 200 348C160 318 128 272 128 212C128 158 155 105 200 45Z"
          stroke="currentColor"
          strokeWidth="0.75"
        />
      </svg>

      {/* Ultra-subtle floating pearl motes */}
      <span className="ambient-mote mote-1 absolute top-[18%] left-[18%] w-2 h-2 rounded-full bg-[#76551C]/15" />
      <span className="ambient-mote mote-2 absolute top-[44%] right-[22%] w-2.5 h-2.5 rounded-full bg-[#C9B99B]/35" />
      <span className="ambient-mote mote-3 absolute top-[72%] left-[32%] w-1.5 h-1.5 rounded-full bg-[#76551C]/15" />
      <span className="ambient-mote mote-4 absolute top-[84%] right-[28%] w-2 h-2 rounded-full bg-[#E6DDCA]/70" />
    </div>
  );
};
