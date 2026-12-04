import { useLanguage } from '../i18n/LanguageContext';
import React, { useRef } from 'react';
import { Product } from '../types';
import { FORMAT_PRICE } from '../data/products';
import { useCart } from '../context/CartContext';

interface FeaturedCarouselProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ products, onSelectProduct }) => {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full overflow-hidden bg-white select-none border-b border-black/10">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 md:px-12 py-6 border-b border-black/10">
        <span className="text-[13px] font-medium tracking-[0.2em] uppercase text-[#1a1a1a]">{t("FEATURED PRODUCTS")}</span>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            aria-label={t("Previous")}
            className="w-8 h-8 flex items-center justify-center border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all text-xs font-bold"
          >
            ←
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label={t("Next")}
            className="w-8 h-8 flex items-center justify-center border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all text-xs font-bold"
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto scrollbar-none snap-x snap-mandatory divide-x divide-black/10"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onSelectProduct(product)}
            className="flex-none w-[75vw] sm:w-[45vw] md:w-[28vw] lg:w-[22vw] snap-start bg-white flex flex-col justify-between group cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative bg-black overflow-hidden">
              <img
                src={product.imagePackshot}
                alt={t(product.name)}
                className="block aspect-square w-full object-contain object-center"
                loading="lazy"
              />

              {/* Quick Add overlay button */}
              <button
                disabled={product.status === 'SOLD OUT'}
                onClick={(e) => {
                  e.stopPropagation();
                  addItem(product);
                }}
                className="relative lg:absolute bottom-0 left-0 right-0 w-full py-2.5 bg-black text-white text-[11px] font-sans font-medium tracking-[0.2em] uppercase translate-y-0 lg:translate-y-full group-hover:translate-y-0 transition-transform duration-200"
              >{t(product.status === 'SOLD OUT' ? 'SOLD OUT' : '+ QUICK ADD')}</button>
            </div>

            {/* Info */}
            <div className="p-4 space-y-1 bg-white">
              <h3 className="text-[12px] md:text-[13px] font-medium tracking-[0.1em] text-[#1a1a1a] uppercase line-clamp-1 group-hover:opacity-60 transition-opacity">
                {t(product.name)}
              </h3>
              <div className="text-[12px] font-bold text-black font-mono">
              {FORMAT_PRICE(product)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
