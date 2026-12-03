import { useLanguage } from '../i18n/LanguageContext';
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, FORMAT_PRICE } from '../data/products';
import { CloseIcon, SearchIcon } from './Icons';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          t(p.name).toLowerCase().includes(query.toLowerCase()) ||
          t(p.category).toLowerCase().includes(query.toLowerCase()) ||
          t(p.description).toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (product: Product) => {
    onSelectProduct(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex flex-col bg-white/95 backdrop-blur-sm select-none">
      {/* Top Bar with Search Input */}
      <div className="w-full border-b border-primary bg-white px-4 md:px-8 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-grow flex items-center space-x-3">
            <SearchIcon className="w-5 h-5 text-primary flex-shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("SEARCH FLARES, ROCKETS, AND SMOKE PRODUCTS...")}
              className="w-full bg-transparent font-mono text-sm md:text-base font-bold uppercase text-primary placeholder:text-secondary/60 focus:outline-none"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-hairline hover:border-primary transition-colors text-primary"
            aria-label={t("Close search")}
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Suggested Search Chips */}
      <div className="w-full border-b border-hairline bg-surface px-4 md:px-8 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-secondary text-[11px] uppercase mr-2">{t("QUICK SEARCH:")}</span>
          {['RED FLARE DNS', 'PARACHUTE ROCKET MK8', 'TONGKAT ASAP FULL BIRU', 'STICK ASAP WARNA-WARNI'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 bg-white border border-hairline hover:border-primary text-primary uppercase text-[11px] transition-colors"
            >
              {t(tag)}
            </button>
          ))}
        </div>
      </div>

      {/* Results Container */}
      <div className="flex-grow overflow-y-auto px-4 md:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          {query.trim() === '' ? (
            <div className="py-16 text-center font-mono text-xs text-secondary uppercase space-y-2">
              <p>{t("[TYPE QUERY TO RETRIEVE ARTICLE INDEX]")}</p>
              <p className="text-[11px] text-secondary/60">{t("PRODUCT CATALOG")}</p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-16 text-center font-mono text-xs text-secondary uppercase">
              {t('No products found for')} "{query}"
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelect(product)}
                  className="border border-hairline hover:border-primary bg-white p-3 cursor-pointer group transition-colors"
                >
                  <div className="aspect-[4/5] bg-surface overflow-hidden border border-hairline mb-3">
                    <img
                      src={product.imagePackshot}
                      alt={t(product.name)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-150"
                    />
                  </div>
                  <h4 className="font-bold text-xs uppercase text-primary line-clamp-1 mt-0.5">
                    {t(product.name)}
                  </h4>
                  <div className="font-mono text-xs font-bold text-primary mt-1">
                    {FORMAT_PRICE(product)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
