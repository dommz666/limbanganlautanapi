import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';

export const TripleFeatureBanners: React.FC = () => {
  const { t } = useLanguage();
  const cards = [
    {
      title: t("CONTACT US"),
      desc: t("Chat langsung via WhatsApp untuk tanya stok flare, smoke bomb, dan pemesanan eceran maupun karton."),
    },
    {
      title: 'LIMBANGAN LAUTAN API',
      desc: t("Limbangan, Garut — Jawa Barat. Siap kirim jalur darat dan melayani pembayaran di tempat (COD)."),
    },
    {
      title: t("SAFETY & PENGIRIMAN"),
      desc: t("Packing rapi, pengiriman khusus jalur darat, dan panduan pemakaian aman di area terbuka (18+)."),
    },
  ];

  return (
    <section className="w-full bg-black border-t border-white/10 select-none">
      <div className="grid grid-cols-1 md:grid-cols-3 w-full divide-y md:divide-y-0 md:divide-x divide-white/10">
        {cards.map((c) => (
          <div
            key={c.title}
            className="aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] relative block overflow-hidden bg-black cursor-default"
          >
            {/* Bottom Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white space-y-2">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider">
                {c.title}
              </h3>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed max-w-xs">
                {c.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
