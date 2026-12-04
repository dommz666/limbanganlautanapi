import { useLanguage } from '../i18n/LanguageContext';
import React, { useState } from 'react';
import { Product } from '../types';
import { FORMAT_PRICE } from '../data/products';
import { useCart } from '../context/CartContext';
import { PlusIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, lastAddedId } = useCart();
  const isSoldOut = product.status === 'SOLD OUT';
  const isJustAdded = lastAddedId === product.id;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSoldOut) {
      addItem(product);
    }
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white flex flex-col cursor-pointer border-b border-r border-black/10 select-none"
    >
      {/* Square frame keeps the full catalog photo visible at every screen size. */}
      <div className="relative w-full bg-black overflow-hidden">
        {/* Primary Packshot Image (Static - does not swap on hover) */}
        <img
          src={product.imagePackshot}
          alt={t(product.name)}
          className="block aspect-square w-full object-contain object-center"
          loading="lazy"
        />

        {/* Tag on Top Left */}
        <div className="absolute top-3 left-3 z-10">
          {isSoldOut ? (
            <span className="font-mono text-[9px] font-bold tracking-[0.2em] bg-accent text-white px-2 py-0.5 uppercase">{t("SOLD OUT")}</span>
          ) : null}
        </div>

        {/* Quick Add Bar (Revealed at bottom of image on hover) */}
        {!isSoldOut && (
          <div
            className={`relative lg:absolute bottom-0 left-0 right-0 z-20 transition-transform duration-200 ease-out ${
              isHovered ? 'translate-y-0' : 'translate-y-0 lg:translate-y-full'
            }`}
          >
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`w-full py-2.5 px-4 font-mono text-[11px] font-medium tracking-[0.2em] uppercase transition-colors flex items-center justify-center space-x-2 ${
                isJustAdded
                  ? 'bg-accent text-white'
                  : 'bg-black text-white hover:bg-neutral-800'
              }`}
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>{isJustAdded ? t("ADDED") : t("+ QUICK ADD")}</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Details Below Image */}
      <div className="p-4 space-y-1.5 bg-white flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-[12px] md:text-[13px] font-medium tracking-[0.1em] text-[#1a1a1a] uppercase line-clamp-1 group-hover:opacity-60 transition-opacity mt-0.5">
            {t(product.name)}
          </h3>
        </div>

        <div className="pt-2 border-t border-black/5 flex items-center justify-between font-mono">
          <span className="text-[12px] font-bold text-black">
            {FORMAT_PRICE(product)}
          </span>
          <span className="text-[10px] text-neutral-400 group-hover:text-black transition-colors">{t("VIEW ›")}</span>
        </div>
      </div>
    </div>
  );
};
