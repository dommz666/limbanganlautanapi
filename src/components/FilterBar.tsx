import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';
import { ProductCategory } from '../types';
import { Grid4Icon, Grid2Icon } from './Icons';

interface FilterBarProps {
  categories: ProductCategory[];
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  totalCount: number;
  gridCols: 2 | 4;
  setGridCols: (cols: 2 | 4) => void;
  onGoHome?: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  totalCount,
  gridCols,
  setGridCols,
  onGoHome,
}) => {
  const { t } = useLanguage();
  return (
    <div className="w-full border-b border-black/10 bg-white select-none">
      {/* Breadcrumb from jamesboogie.com */}
      <div className="px-4 md:px-12 pt-6 pb-2 flex items-center space-x-2 text-[11px] font-mono tracking-wider uppercase text-black">
        <button onClick={onGoHome} className="hover:opacity-50 transition-opacity">{t("HOME")}</button>
        <span className="text-neutral-400">&gt;</span>
        <span className="font-bold">{t("SHOP")}</span>
        {activeCategory !== 'ALL' && (
          <>
            <span className="text-neutral-400">&gt;</span>
            <span className="text-neutral-500">{t(activeCategory)}</span>
          </>
        )}
      </div>

      {/* Filter Row */}
      <div className="px-4 md:px-12 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-1 md:pb-0 font-sans">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`px-3 py-1.5 text-[11px] tracking-[0.15em] uppercase whitespace-nowrap transition-colors border ${
                  isActive
                    ? 'bg-black text-white border-black font-semibold'
                    : 'text-black/80 bg-white border-transparent hover:border-black/20'
                }`}
              >
                {category === 'ALL' ? t("ALL PRODUCTS") : t(category)}
              </button>
            );
          })}
        </div>

        {/* View Switcher & Catalog Count */}
        <div className="flex items-center justify-between md:justify-end space-x-4 font-mono text-[11px] text-neutral-500">
          <span>{totalCount} {t("PRODUCTS")}</span>

          <div className="flex items-center border border-black/15">
            <button
              onClick={() => setGridCols(2)}
              className={`p-1.5 transition-colors ${
                gridCols === 2 ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'
              }`}
              title={t("2-Column View")}
              aria-label={t("2-Column View")}
            >
              <Grid2Icon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={`p-1.5 transition-colors ${
                gridCols === 4 ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'
              }`}
              title={t("4-Column View")}
              aria-label={t("4-Column View")}
            >
              <Grid4Icon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
