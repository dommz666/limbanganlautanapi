import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';

export const TripleFeatureBanners: React.FC = () => {
  const { t } = useLanguage();
  const cards = [
    {
      title: t("CONTACT US"),
    },
    {
      image: '/images/aboutpg.jpg',
      desc: t("Rock n Roll Fire Works Store — 2025. Penyedia flare, parachute rocket, dan smoke bomb. Limbangan, Garut — Jawa Barat."),
    },
    {
      title: t("SAFETY & PENGIRIMAN"),
    },
  ];

  return (
    <section className="w-full bg-black border-t border-white/10 select-none">
      <div className="grid grid-cols-1 md:grid-cols-3 w-full divide-y md:divide-y-0 md:divide-x divide-white/10">
        {cards.map((c) => (
          <div
            key={c.title ?? c.image}
            className="aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] relative block overflow-hidden bg-black cursor-default"
          >
            {c.image && (
              <>
                <img
                  src={c.image}
                  alt="Interior toko Limbangan Lautan Api"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
              </>
            )}
            <div className={`absolute inset-0 p-8 flex flex-col text-white space-y-2 ${c.image ? 'justify-end' : 'items-center justify-center text-center'}`}>
              {c.title && (
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider">
                  {c.title}
                </h3>
              )}
              {c.desc && (
                <p className="text-xs text-neutral-300 font-sans leading-relaxed max-w-xs">
                  {c.desc}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
