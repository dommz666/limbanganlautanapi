import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section
      className="w-full bg-black pt-20"
    >
      <div className="relative mx-auto w-full aspect-[9/16] max-h-[calc(100svh-5rem)] overflow-hidden bg-black sm:aspect-[1920/1080] sm:max-h-none sm:max-w-[1920px]">
        <video
          width={1920}
          height={1080}
          aria-label="Video Limbangan Lautan Api"
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="auto"
          poster="/videos/hero-homepage-poster.jpg"
          className="block h-full w-full object-cover contrast-[1.08] saturate-[1.05] sm:object-contain"
        >
          <source src="/videos/vid-depan.mp4" type="video/mp4" />
          Browser Anda tidak mendukung pemutaran video.
        </video>

      </div>
    </section>
  );
};
