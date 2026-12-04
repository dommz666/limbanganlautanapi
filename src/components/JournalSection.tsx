import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';

export const JournalSection: React.FC = () => {
  const { t } = useLanguage();
  const articles = [
    {
      id: 'catalog-flare',
      title: 'RED FLARE DNS LANTERN',
      category: 'VARIAN PRODUK',
      image: '/images/flare-dns.webp.jpeg',
      synopsis: t("Lihat pilihan 1 pcs, 2 pcs, box, dan karton pada katalog produk."),
    },
    {
      id: 'catalog-rocket',
      title: 'PARACHUTE ROCKET MK8',
      category: 'KATALOG FLARE',
      image: '/images/parachute-rocket-mk8.jpeg',
      synopsis: t("Cek harga dan status produk di katalog, lalu tanyakan stok kepada admin."),
    },
    {
      id: 'catalog-smoke',
      title: t("PRODUK ASAP"),
      category: 'KATALOG ASAP',
      image: '/images/stick-asap-warna-warni.jpeg',
      synopsis: t("Katalog memuat tongkat asap biru dan stick asap warna-warni."),
    },
  ];

  return (
    <section className="w-full bg-white border-b border-hairline py-12 md:py-20 px-4 md:px-8 select-none">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-secondary tracking-widest uppercase">{t("LIMBANGAN LAUTAN API // INFORMASI PRODUK")}</div>
            <h2 className="text-3xl md:text-5xl font-black text-primary tracking-tight uppercase">{t("PRODUK & PEMESANAN")}</h2>
          </div>
          <div className="font-mono text-xs text-secondary">{t("3 PILIHAN INFORMASI")}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((item) => (
            <article key={item.id} className="border border-hairline bg-white flex flex-col">
              <div className="relative aspect-[16/10] bg-surface overflow-hidden border-b border-hairline">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain object-center bg-black"
                />
                <div className="absolute top-2 left-2 font-mono text-[10px] bg-black text-white px-1.5 py-0.5 uppercase">
                  {t(item.category)}
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-bold text-primary font-sans uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-secondary leading-relaxed pt-2 border-t border-hairline font-sans">
                  {item.synopsis}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
