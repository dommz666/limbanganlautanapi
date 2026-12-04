import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';

interface ShopByCategoriesProps {
  onSelectCategory: (cat: string) => void;
}

export const ShopByCategories: React.FC<ShopByCategoriesProps> = ({ onSelectCategory }) => {
  const { t } = useLanguage();
  const categories = [
    {
      title: 'FLARE',
      cat: 'FLARE',
      image: '/images/flare-dns-karton.webp',
    },
    {
      title: t("BOMB SMOKE"),
      cat: 'BOMB SMOKE',
      image: '/images/stick-asap-warna-warni.jpeg',
    },
  ];

  return (
    <section className="w-full bg-white border-b border-black/10 select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 md:px-12 py-4 md:py-6 border-b border-black/10">
        <span className="text-[13px] font-medium tracking-[0.2em] uppercase text-[#1a1a1a]">{t("SHOP BY CATEGORIES")}</span>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2">
        {categories.map((c) => (
          <div
            key={c.title}
            onClick={() => onSelectCategory(c.cat)}
            className="aspect-[4/5] md:aspect-[4/3] bg-black relative overflow-hidden group/item cursor-pointer"
          >
            <img
              src={c.image}
              alt={c.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover/item:scale-105 group-hover/item:opacity-95 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-black/35 group-hover/item:bg-black/20 transition-colors" />
            <div className="absolute bottom-8 md:bottom-12 left-0 right-0 flex justify-center items-center">
              <span className="text-white text-[13px] md:text-[15px] font-medium tracking-[0.2em] transition-transform duration-500 group-hover/item:scale-105 flex items-center gap-2">
                {c.title}
                <span className="-mt-[6px] text-[24px] md:text-[28px]">&rsaquo;</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
