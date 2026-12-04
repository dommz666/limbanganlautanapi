import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section
      className="w-full bg-black pt-20"
    >
      <div className="relative mx-auto w-full max-w-[1000px] aspect-[1000/560] overflow-hidden">
        <video
          width={1000}
          height={560}
          aria-label="Video Limbangan Lautan Api"
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="auto"
          poster="/videos/hero-homepage-poster.jpg"
          className="block w-full h-full object-contain"
        >
          <source src="/videos/hero-homepage.mp4" type="video/mp4" />
          Browser Anda tidak mendukung pemutaran video.
        </video>

      </div>
    </section>
  );
};
