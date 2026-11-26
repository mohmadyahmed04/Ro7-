import React from 'react';

export default function GrainOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none" aria-hidden="true">
      {/* 35mm Analog Film Grain Layer */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.045] mix-blend-overlay">
        <filter id="film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#film-grain)" />
      </svg>

      {/* Cinematic Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(23, 21, 16, 0.75) 100%)',
        }}
      />

      {/* Warm Ambient Romantic Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[30vh] opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #722F37 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
