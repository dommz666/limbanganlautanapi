import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  gridCols: 2 | 4;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onSelectProduct, gridCols }) => {
  const { t } = useLanguage();
  if (products.length === 0) {
    return (
      <div className="w-full py-24 text-center border-b border-black/10">
        <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest">{t("[NO ARTICLES CORRESPOND TO FILTER SELECTION]")}</p>
      </div>
    );
  }

  const gridClass = gridCols === 2
    ? 'grid grid-cols-1 sm:grid-cols-2'
    : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <section className="w-full bg-white border-b border-black/10">
      <div className={`${gridClass} border-l border-t border-black/10`}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
};
