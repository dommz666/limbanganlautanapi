import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen h-[100svh] min-h-screen bg-neutral-900 overflow-hidden select-none">
      {/* Full-HD Hero Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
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
