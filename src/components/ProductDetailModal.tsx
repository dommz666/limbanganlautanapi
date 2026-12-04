import { useLanguage } from '../i18n/LanguageContext';
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { FORMAT_PRICE } from '../data/products';
import { useCart } from '../context/CartContext';
import { CloseIcon, PlusIcon, MinusIcon, WarningIcon } from './Icons';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setQuantity(1);
    setSelectedImageIndex(0);
  }, [product]);

  if (!product) return null;

  const isSoldOut = product.status === 'SOLD OUT';

  const handleAddToCart = () => {
    if (isSoldOut) return;
    addItem(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-start md:items-center justify-center p-0 md:p-6 bg-black/75 backdrop-grayscale overflow-y-auto select-none">
      {/* Modal Container: ZERO border radius, ZERO shadow, 1px solid hairline border */}
      <div 
        className="relative w-full max-w-6xl min-h-screen md:min-h-0 bg-white border border-primary flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-3 right-3 z-30 p-2 bg-white border border-hairline text-primary"
          aria-label={t("Close dialog")}
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN (60%): Vertically stacked high-res product photos */}
        <div className="w-full md:w-3/5 bg-surface border-b md:border-b-0 md:border-r border-hairline p-4 md:p-8 flex flex-col space-y-4 md:max-h-[85vh] md:overflow-y-auto">
          {/* Main Selected Image */}
          <div className="relative w-full aspect-square bg-black border border-hairline overflow-hidden">
            <img
              src={product.gallery[selectedImageIndex] || product.imagePackshot}
              alt={t(product.name) + " " + (selectedImageIndex + 1)}
              className="w-full h-full object-contain object-center"
            />
            <div className="absolute top-3 left-3 font-mono text-[10px] bg-black text-white px-2 py-0.5 uppercase">
              {t("GALLERY")} // 0{selectedImageIndex + 1}
            </div>
          </div>

          {/* Thumbnail Stack */}
          <div className="grid grid-cols-4 gap-2 pt-2">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative aspect-square bg-black border overflow-hidden transition-all ${
                  selectedImageIndex === idx
                    ? 'border-primary ring-1 ring-primary'
                    : 'border-hairline opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={t("Thumbnail") + " " + (idx + 1)}
                  className="w-full h-full object-contain object-center"
                />
              </button>
            ))}
          </div>

          <div className="p-4 bg-white border border-hairline font-mono text-xs text-secondary leading-relaxed space-y-2">
            <div className="text-primary font-bold uppercase tracking-wider">{t("PRODUCT SYNOPSIS:")}</div>
            <p className="font-sans text-xs text-primary/90 leading-relaxed">{t(product.description)}</p>
          </div>
        </div>

        {/* RIGHT COLUMN (40%, sticky): Specs, Price, Controls, Disclaimer */}
        <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between bg-white overflow-y-auto">
          <div>
            {/* Header Controls */}
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <button
                onClick={onClose}
                className="hidden md:flex items-center space-x-1 ml-auto text-xs font-mono uppercase text-secondary hover:text-primary transition-colors p-1"
                aria-label={t("Close details")}
              >
                <span>{t("[ESC / CLOSE]")}</span>
                <CloseIcon className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Title & Price */}
            <div className="py-6 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] px-1.5 py-0.5 bg-surface text-primary border border-hairline uppercase">
                  {t(product.category)}
                </span>
                {isSoldOut && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 bg-accent text-white uppercase font-bold">{t("SOLD OUT")}</span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-primary tracking-tight uppercase">
                {t(product.name)}
              </h2>
              <div className="font-mono text-xl font-bold text-primary pt-1">
                {FORMAT_PRICE(product)}
              </div>
            </div>

          </div>

          {/* Purchase Actions & Disclaimer */}
          <div className="space-y-4 pt-4 border-t border-hairline">
            {!isSoldOut ? (
              <div className="flex items-stretch gap-2">
                {/* Quantity Selector */}
                <div className="flex items-center border border-primary bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-primary hover:bg-surface transition-colors"
                    aria-label={t("Decrease quantity")}
                  >
                    <MinusIcon className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-xs font-bold px-4 py-2 text-primary select-none min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-primary hover:bg-surface transition-colors"
                    aria-label={t("Increase quantity")}
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add To Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-grow bg-primary text-white font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors py-3.5 px-4 text-center"
                >
                  {t('ADD TO CART')}{product.priceIDR !== null && ` // ${FORMAT_PRICE(product, quantity)}`}
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full bg-surface text-secondary border border-hairline font-mono text-xs font-bold uppercase tracking-widest py-3.5 cursor-not-allowed"
              >{t("ARTICLE DEPLETED // SOLD OUT")}</button>
            )}

            {/* Directive Box */}
            <div className="p-3 bg-white border border-accent/60 flex items-start space-x-2.5 text-accent font-mono text-[11px] leading-tight">
              <WarningIcon className="w-4 h-4 flex-shrink-0 mt-0.5 text-accent" />
              <div>
                <span className="font-bold uppercase tracking-wider block mb-0.5">{t("STATUTORY DIRECTIVE:")}</span>{t("18+ ONLY FOR PYROTECHNIC ARTICLES. OUTDOOR USE ONLY. DOMESTIC GROUND SHIPPING ONLY (HAZMAT REGULATION).")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
