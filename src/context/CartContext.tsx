import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { PRODUCTS } from '../data/products';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  totalItems: number;
  totalPriceIDR: number | null;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  lastAddedId: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'JB_PYRO_CART_V2';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];

      const savedItems = JSON.parse(saved) as CartItem[];
      return savedItems.reduce<CartItem[]>((normalizedItems, item) => {
        const currentProduct = PRODUCTS.find(product => product.id === item.product?.id);
        if (!currentProduct || currentProduct.status === 'SOLD OUT' || !Number.isSafeInteger(item.quantity) || item.quantity < 1) return normalizedItems;
        const existing = normalizedItems.find(({ product }) => product.id === item.product.id);
        if (existing) {
          existing.quantity += item.quantity;
        } else {
          normalizedItems.push({ product: currentProduct, quantity: item.quantity });
        }
        return normalizedItems;
      }, []);
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // quota
    }
  }, [items]);

  const addItem = (product: Product, quantity = 1) => {
    const currentProduct = PRODUCTS.find(item => item.id === product.id);
    if (!currentProduct || currentProduct.status === 'SOLD OUT') return;
    product = currentProduct;
    
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    setLastAddedId(product.id);
    setTimeout(() => {
      setLastAddedId(null);
    }, 1200);

    setIsCartOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPriceIDR = items.reduce<number | null>(
    (sum, item) => sum === null || item.product.priceIDR === null ? null : sum + item.product.priceIDR * item.quantity,
    0
  );
  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        totalItems,
        totalPriceIDR,
        isCartOpen,
        setIsCartOpen,
        lastAddedId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
