import { useLanguage } from '../i18n/LanguageContext';
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  activeTab: 'home' | 'shop' | 'journal' | 'brand' | 'safety';
  isAtTop: boolean;
  setActiveTab: (tab: 'home' | 'shop' | 'journal' | 'brand' | 'safety') => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectCategory?: (cat: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCart,
  onOpenSearch,
  onSelectCategory,
}) => {
  const { t } = useLanguage();
  const { totalItems } = useCart();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (categoryName: string) => {
    setActiveTab('shop');
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-black text-white transition-all duration-300 ease-in-out transform-gpu border-b border-white/15 shadow-sm select-none">
      {/* Main Bar */}
      <div className="relative mx-auto px-4 md:px-8 lg:px-12 flex h-20 items-center">
        <button
          type="button"
          onClick={() => {
            setActiveTab('home');
            setMegaMenuOpen(false);
            setMobileMenuOpen(false);
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88px] min-[375px]:w-28 sm:w-32 lg:w-36 hover:opacity-80 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label="Limbangan Lautan Api"
        >
          {/* Frame the artwork without the empty space in the original portrait file. */}
          <svg viewBox="0 520 1086 455" className="block w-full" role="img" aria-label="Limbangan Lautan Api — Rock N Roll Fire Works Store">
            <image href="/images/logo-limbangan.png" width="1086" height="1448" />
          </svg>
        </button>
        {/* Mobile View (< lg) */}
        <div className="flex w-full items-center lg:hidden h-full">
          <div className="flex-1 flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:opacity-50 transition-opacity"
              aria-label={t("Toggle Menu")}
            >
              <img src="/hamburger.svg" alt={t("Menu")} className="w-6 h-6 invert" />
            </button>
            <LanguageSwitcher mobile compact dark />
          </div>

          <div className="flex-1 flex justify-end items-center gap-1">
            <button
              onClick={onOpenSearch}
              className="p-2 text-white hover:opacity-50 transition-opacity"
              aria-label={t("Search")}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            <button
              onClick={onOpenCart}
              className="min-h-11 flex items-center gap-1 p-1 text-[11px] font-medium text-white hover:opacity-50"
              aria-label={`${t('CART')} (${totalItems})`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 7h14l1 14H4L5 7Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span>({totalItems})</span>
            </button>
          </div>
        </div>

        {/* Desktop View (lg+) */}
        <div className="hidden lg:flex w-full items-center justify-between h-full">
          {/* Left Nav */}
          <nav className="flex items-center gap-8 text-[13px] font-regular uppercase tracking-[0.2em] h-full">
            <div className="h-full flex items-center">
              <button
                onClick={() => {
                  setActiveTab('shop');
                  setMegaMenuOpen(false);
                }}
                onMouseEnter={() => setMegaMenuOpen(true)}
                className={`transition-colors hover:opacity-50 h-full flex items-center ${
                  activeTab === 'shop' ? 'text-white font-semibold' : 'text-white/80'
                }`}
              >{t("SHOP")}</button>
            </div>
            <div className="h-full flex items-center">
              <button
                onClick={() => {
                  setActiveTab('journal');
                  setMegaMenuOpen(false);
                }}
                className={`transition-colors hover:opacity-50 h-full flex items-center ${
                  activeTab === 'journal' ? 'text-white font-semibold' : 'text-white/80'
                }`}
              >{t("JOURNAL")}</button>
            </div>
            <div className="h-full flex items-center">
              <button
                onClick={() => {
                  setActiveTab('brand');
                  setMegaMenuOpen(false);
                }}
                className={`transition-colors hover:opacity-50 h-full flex items-center ${
                  activeTab === 'brand' ? 'text-white font-semibold' : 'text-white/80'
                }`}
              >{t("THE BRAND")}</button>
            </div>
          </nav>

          {/* Right Nav */}
          <div className="flex items-center justify-end gap-3 font-mono">
            <LanguageSwitcher dark />
            {/* Search */}
            <button
              onClick={onOpenSearch}
              className="px-3 py-2 text-[13px] font-sans font-regular tracking-[0.2em] transition-colors hover:opacity-50 cursor-pointer text-white uppercase"
            >{t("SEARCH")}</button>

            {/* Cart */}
            <button
              onClick={onOpenCart}
              className="px-4 py-2 bg-black text-white border border-white/40 text-[12px] font-sans font-medium tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
            >
              {t('CART')} ({totalItems})
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Mega Menu Dropdown (Exact markup & styling of jamesboogie.com) */}
      <div
        onMouseLeave={() => setMegaMenuOpen(false)}
        className={`absolute top-full left-0 w-80 max-w-[calc(100vw-2rem)] bg-white text-black border border-black/10 transition-all duration-300 ease-in-out overflow-hidden hidden lg:block ${
          megaMenuOpen ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <div className="w-full grid grid-cols-1">
          {/* Column 1: Products */}
          <div className="p-6 space-y-5">
            <h3 className="text-[12px] font-bold tracking-[0.2em] text-black uppercase">{t("PRODUCTS")}</h3>
            <ul className="space-y-3 pt-1">
              {[
                { label: 'ALL PRODUCTS', cat: 'ALL' },
                { label: 'FLARE', cat: 'FLARE' },
                { label: 'BOMB SMOKE', cat: 'BOMB SMOKE' },
                { label: 'GATLING GUN', cat: 'GATLING GUN' },
              ].map((item) => (
                <li key={item.cat} className="flex items-center gap-2 group">
                  <span className="text-[16px] text-neutral-400 group-hover:text-black font-regular tracking-tighter">
                    &gt;
                  </span>
                  <button
                    onClick={() => handleCategoryClick(item.cat)}
                    className="text-[12px] font-regular tracking-[0.15em] text-black/80 hover:text-black transition-colors uppercase text-left"
                  >
                    {t(item.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-black/10 px-6 py-6 space-y-4 text-xs font-mono uppercase">
          <button
            onClick={() => {
              setActiveTab('shop');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 font-bold text-black border-b border-black/5"
          >{t("SHOP ALL PRODUCTS")}</button>
          <button
            onClick={() => {
              setActiveTab('journal');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 font-bold text-black border-b border-black/5"
          >{t("JOURNAL")}</button>
          <button
            onClick={() => {
              setActiveTab('brand');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 font-bold text-black border-b border-black/5"
          >{t("THE BRAND")}</button>
          <button
            onClick={() => {
              setActiveTab('safety');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 font-bold text-accent border-b border-black/5"
          >{t("SAFETY PROTOCOLS [18+]")}</button>

        </div>
      )}
    </header>
  );
};
