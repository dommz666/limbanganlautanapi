import React from 'react';

export const AboutJamesBoogie: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16 px-4 md:px-12 border-b border-black/10 select-none">
      <div className="w-full max-w-6xl">
        <h2 className="text-[20px] md:text-[28px] font-medium uppercase leading-tight mb-2 tracking-wide text-black">
          ABOUT
        </h2>
        <h3 className="text-[13px] md:text-[15px] font-mono font-bold uppercase tracking-[0.15em] text-black/90 mb-5">
          ROCK N ROLL FIRE WORKS STORE — 2025
        </h3>
        <div className="max-w-5xl space-y-4 text-[13px] md:text-[15px] leading-relaxed md:leading-[1.8] text-black/80 font-normal">
          <p>
            Born from the spirit of rock ’n’ roll and the culture of celebration, ROCK N ROLL FIRE WORKS STORE represents passion, energy, and the freedom to express yourself.
            <br />
            Built on a foundation of dedication and individuality, we bring together products that add excitement to every occasion.
          </p>
          <p>
            More than just a store, we stand for character, creativity and an uncompromising passion for what we do.
            <br />
            Inspired by the people who celebrate life in their own way, we believe every moment deserves to be memorable.
          </p>
          <p>
            Driven by passion, built with purpose, and powered by love. Keep the spirit alive.
            <br />
            Let the celebration begin.
          </p>
        </div>
      </div>
    </section>
  );
};
