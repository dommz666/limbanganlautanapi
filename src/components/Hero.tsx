import React, { useEffect, useRef } from 'react';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const updateSource = () => {
      const source = mobileQuery.matches
        ? '/videos/vid-mobile.mp4'
        : '/videos/vid-desktop.mp4';

      if (video.getAttribute('src') === source) return;

      video.muted = true;
      video.src = source;
      video.load();
      // Autoplay may be blocked by battery/data-saving settings; controls stay available.
      void video.play().catch(() => {});
    };

    updateSource();
    mobileQuery.addEventListener('change', updateSource);
    return () => {
      mobileQuery.removeEventListener('change', updateSource);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, []);

  return (
    <section
      className="w-full bg-black pt-20"
    >
      <div className="relative mx-auto w-full aspect-[9/16] max-h-[calc(100svh-5rem)] overflow-hidden bg-black min-[769px]:aspect-[1920/1080] min-[769px]:max-h-none min-[769px]:max-w-[1920px]">
        <video
          ref={videoRef}
          width={1920}
          height={1080}
          aria-label="Video Limbangan Lautan Api"
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="metadata"
          poster="/videos/hero-responsive-poster.webp"
          className="block h-full w-full object-cover"
        >
          Browser Anda tidak mendukung pemutaran video.
        </video>

      </div>
    </section>
  );
};
