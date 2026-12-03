import React from 'react';

export const TripleFeatureBanners: React.FC = () => {
  const cards = [
    {
      title: 'CONTACT US',
      desc: 'Chat langsung via WhatsApp untuk tanya stok flare, smoke bomb, dan pemesanan eceran maupun karton.',
      image: '/images/flare-dns-karton.jpg',
    },
    {
      title: 'LIMBANGAN LAUTAN API',
      desc: 'Limbangan, Garut — Jawa Barat. Siap kirim jalur darat dan melayani pembayaran di tempat (COD).',
      image: '/images/smoke-bomb-5pcs.jpg',
    },
    {
      title: 'SAFETY & PENGIRIMAN',
      desc: 'Packing rapi, pengiriman khusus jalur darat, dan panduan pemakaian aman di area terbuka (18+).',
      image: '/images/parachute-rocket-mk8.jpg',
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
            <img
              src={c.image}
              alt={c.title}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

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
