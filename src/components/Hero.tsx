import React from 'react';

interface HeroProps {
  isAtTop: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isAtTop }) => {
  return (
    <section
      className={`relative w-full bg-neutral-900 overflow-hidden select-none transition-[height] duration-700 ease-in-out ${
        isAtTop ? 'h-[100svh]' : 'h-[70svh] min-h-[28rem]'
      }`}
    >
      {/* Full-HD Hero Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/videos/hero-banner.mp4" type="video/mp4" />
        </video>

        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-black/10 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    </section>
  );
};
