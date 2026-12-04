import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { ShopByCategories } from './components/ShopByCategories';
import { AboutJamesBoogie } from './components/AboutJamesBoogie';
import { TripleFeatureBanners } from './components/TripleFeatureBanners';
import { FilterBar } from './components/FilterBar';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { JournalSection } from './components/JournalSection';
import { BrandSection } from './components/BrandSection';
import { SafetySection } from './components/SafetySection';
import { Footer } from './components/Footer';
import { PRODUCTS } from './data/products';
import { Product, ProductCategory } from './types';
import { useCart } from './context/CartContext';

const CATEGORIES: ProductCategory[] = [
  'ALL',
  'FLARE',
  'BOMB SMOKE',
  'GATLING GUN',
];

export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'journal' | 'brand' | 'safety'>('home');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('ALL');
  const [gridCols, setGridCols] = useState<2 | 4>(4);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  const { isCartOpen, setIsCartOpen } = useCart();
  const isOverlayOpen = isCartOpen || isSearchOpen || selectedProduct !== null;

  useEffect(() => {
    if (!isOverlayOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOverlayOpen]);

  useEffect(() => {
    const updateScrollPosition = () => setIsAtTop(window.scrollY <= 1);

    updateScrollPosition();
    window.addEventListener('scroll', updateScrollPosition, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollPosition);
  }, []);

  // Filter products by category
  const filteredProducts = activeCategory === 'ALL'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleNavigate = (tab: 'home' | 'shop' | 'journal' | 'brand' | 'safety') => {
    setIsCartOpen(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (categoryName: string) => {
    setIsCartOpen(false);
    setActiveTab('shop');
    setActiveCategory(categoryName as ProductCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-white text-[#1a1a1a] flex flex-col font-sans antialiased selection:bg-black selection:text-white ${activeTab === 'home' ? '' : 'pt-20'}`}>
      {/* Fixed Header with Mega Menu */}
      <Header
        activeTab={activeTab}
        isAtTop={isAtTop}
        setActiveTab={handleNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onSelectCategory={handleCategorySelect}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <>
            {/* Section 1: Full-HD Hero Video */}
            <Hero isAtTop={isAtTop} />

            {/* Section 2: FEATURED PRODUCTS Horizontal Carousel */}
            <FeaturedCarousel
              products={PRODUCTS}
              onSelectProduct={(p) => setSelectedProduct(p)}
            />

            {/* Section 3: SHOP BY CATEGORIES (Jackets, Sweats, Tactical Pyro, Accessories) */}
            <ShopByCategories
              onSelectCategory={handleCategorySelect}
            />

            {/* Section 4: ABOUT JAMES BOOGIE (Official Manifesto from Bandung) */}
            <AboutJamesBoogie />

            {/* Section 5: Triple Banners (CONTACT US, LIMBANGAN LAUTAN API, SAFETY & PENGIRIMAN) */}
            <TripleFeatureBanners />
          </>
        )}

        {activeTab === 'shop' && (
          <div className="w-full">
            {/* Breadcrumb & Category Filter Bar */}
            <FilterBar
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              totalCount={filteredProducts.length}
              gridCols={gridCols}
              setGridCols={setGridCols}
              onGoHome={() => handleNavigate('home')}
            />

            {/* Product Catalog Grid */}
            <ProductGrid
              products={filteredProducts}
              onSelectProduct={(product) => setSelectedProduct(product)}
              gridCols={gridCols}
            />
          </div>
        )}

        {activeTab === 'journal' && <JournalSection />}

        {activeTab === 'brand' && <BrandSection onExploreShop={() => handleNavigate('shop')} />}

        {activeTab === 'safety' && <SafetySection />}
      </main>

      {/* Exact James Boogie Footer */}
      <Footer
        onNavigate={handleNavigate}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer onContinueShopping={() => handleNavigate('shop')} />

      {/* Search Overlay Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

    </div>
  );
}

export default App;
