import React, { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { FORMAT_AMOUNT } from '../data/products';
import { CloseIcon, PlusIcon, MinusIcon, WhatsAppIcon } from './Icons';

interface CartDrawerProps {
  onContinueShopping: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onContinueShopping }) => {
  const {
    items,
    removeItem,
    updateQuantity,
    totalPriceIDR,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [isConfirmed18, setIsConfirmed18] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const orderSubmitted = useRef(false);

  useEffect(() => {
    const resetCheckout = () => {
      orderSubmitted.current = false;
      setIsSubmittingOrder(false);
    };
    window.addEventListener('pageshow', resetCheckout);
    window.addEventListener('focus', resetCheckout);
    if (isCartOpen) resetCheckout();
    return () => {
      window.removeEventListener('pageshow', resetCheckout);
      window.removeEventListener('focus', resetCheckout);
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD_IDR = 750000;
  const diff = FREE_SHIPPING_THRESHOLD_IDR - totalPriceIDR;

  const handleWhatsAppCheckout = () => {
    if (items.length === 0 || orderSubmitted.current) return;
    if (!isConfirmed18) {
      alert('Silakan konfirmasi bahwa Anda berusia minimal 18 tahun.');
      return;
    }
    orderSubmitted.current = true;
    setIsSubmittingOrder(true);

    const name = customerName.trim() || '-';
    const address = customerAddress.trim() || '-';

    let message = `Halo, saya ingin memesan:\n`;
    message += `*Kode pesanan:* LLA-${Date.now().toString().slice(-6)}\n\n`;
    message += `*Daftar produk:*\n`;
    
    items.forEach((item, index) => {
      message += `${index + 1}. *${item.product.name}*\n`;
      message += `   Jumlah: ${item.quantity}\n`;
      message += `   Harga satuan: ${FORMAT_AMOUNT(item.product.priceIDR)}\n`;
      message += `   Subtotal: ${FORMAT_AMOUNT(item.product.priceIDR * item.quantity)}\n\n`;
    });

    message += `*Total barang:* ${totalItems} item\n`;
    message += `*Total harga:* ${FORMAT_AMOUNT(totalPriceIDR)}\n`;
    message += `*Nama:* ${name}\n`;
    message += `*Alamat tujuan:* ${address}\n`;
    message += `*Ongkir:* ${diff <= 0 ? 'Gratis, mohon konfirmasi' : 'Mohon diinformasikan'}\n`;
    message += `\nMohon konfirmasi ketersediaan stok, ongkir, dan metode pembayaran. Terima kasih.`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/62882000489477?text=${encoded}`;
    // Navigate directly so mobile browsers and in-app webviews can hand off to
    // WhatsApp without blocking a script-opened popup.
    window.location.assign(waUrl);
  };

  return (
    <div className="fixed inset-0 z-[120] overflow-hidden select-none">
      {/* Semi-transparent backdrop */}
      <div
        className="absolute inset-0 bg-black/60 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Slide-over panel: ZERO border-radius, 1px solid #0A0A0A left border */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 md:pl-10">
        <div className="cart-panel w-screen max-w-md h-full min-h-0 bg-white border-l border-primary flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-hairline flex flex-wrap gap-2 items-center justify-between bg-white shrink-0">
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sm uppercase tracking-tight text-primary">
                KERANJANG
              </span>
              <span className="font-mono text-xs text-secondary">
                [{totalItems.toString().padStart(2, '0')} ITEMS]
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onContinueShopping}
                className="min-h-11 px-2.5 py-2 text-[10px] font-bold tracking-wider text-primary border border-hairline hover:border-primary transition-colors"
              >
                + TAMBAH BARANG
              </button>
              <button
                onClick={() => setIsCartOpen(false)}
                className="min-w-11 min-h-11 flex items-center justify-center text-secondary hover:text-primary transition-colors border border-hairline hover:border-primary"
                aria-label="Close cart"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {/* Cart Item List */}
          <div className="divide-y divide-hairline">
            {items.length === 0 ? (
              <div className="py-24 px-6 text-center space-y-3 font-mono">
                <p className="text-xs text-secondary uppercase tracking-widest">
                  [BAG IS EMPTY // NO ARTICLES SELECTED]
                </p>
                <button
                  onClick={onContinueShopping}
                  className="text-xs uppercase underline text-primary hover:text-secondary"
                >
                  RETURN TO SHOP
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.product.id}-${idx}`} className="p-4 flex space-x-4 bg-white">
                  {/* Thumbnail: sharp corners, hairline border */}
                  <div className="w-20 h-24 bg-surface border border-hairline flex-shrink-0 overflow-hidden">
                    <img
                      src={item.product.imagePackshot}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="min-w-0 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-xs uppercase text-primary leading-tight line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="font-mono text-[10px] text-accent hover:underline uppercase pl-2"
                        >
                          [REMOVE]
                        </button>
                      </div>
                      <div className="font-mono text-xs font-semibold text-primary mt-1">
                        {FORMAT_AMOUNT(item.product.priceIDR)}
                      </div>
                    </div>

                    {/* Quantity Selector & Item Subtotal */}
                    <div className="flex flex-wrap gap-2 items-center justify-between pt-2 border-t border-hairline mt-2">
                      <div className="flex items-center border border-hairline">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="min-w-11 min-h-11 flex items-center justify-center text-secondary hover:text-primary transition-colors hover:bg-surface touch-manipulation"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="w-3 h-3" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          inputMode="numeric"
                          aria-label={`Jumlah ${item.product.name}`}
                          value={item.quantity}
                          onChange={(e) => {
                            const quantity = Number(e.target.value);
                            if (Number.isSafeInteger(quantity) && quantity > 0) {
                              updateQuantity(item.product.id, quantity);
                            }
                          }}
                          className="w-12 min-h-11 text-center font-mono text-base text-primary font-bold bg-white"
                        />
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="min-w-11 min-h-11 flex items-center justify-center text-secondary hover:text-primary transition-colors hover:bg-surface touch-manipulation"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono text-xs font-bold text-primary">
                        {FORMAT_AMOUNT(item.product.priceIDR * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer & Checkout CTAs */}
          {items.length > 0 && (
            <div className="cart-checkout p-4 border-t border-primary bg-white space-y-4">
              {/* WhatsApp Checkout Fields */}
              <div className="space-y-2 border border-hairline p-3 bg-surface font-mono text-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  DISPATCH REQUISITION DETAILS:
                </div>
                <input
                  type="text"
                  placeholder="CONSIGNEE NAME (OPTIONAL)"
                  value={customerName}
                  autoComplete="name"
                  aria-label="Nama pembeli"
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-white border border-hairline px-2.5 py-2 text-base md:text-xs font-mono text-primary placeholder:text-secondary/60 focus:outline-none focus:border-primary"
                />
                <textarea
                  rows={2}
                  placeholder="ALAMAT TUJUAN (JALAN, KOTA, PROVINSI)"
                  value={customerAddress}
                  autoComplete="street-address"
                  aria-label="Alamat tujuan"
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full bg-white border border-hairline px-2.5 py-2 text-base md:text-xs font-mono text-primary placeholder:text-secondary/60 focus:outline-none focus:border-primary"
                />

                <label className="flex items-center space-x-2 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isConfirmed18}
                    onChange={(e) => setIsConfirmed18(e.target.checked)}
                    className="w-3.5 h-3.5 accent-primary"
                  />
                  <span className="text-[10px] text-secondary">
                    CONFIRM 18+ AGE & TERMS
                  </span>
                </label>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-1 font-mono text-xs">
                <div className="flex justify-between text-secondary">
                  <span>SUBTOTAL:</span>
                  <span>{FORMAT_AMOUNT(totalPriceIDR)}</span>
                </div>
                <div className="flex justify-between text-secondary">
                  <span>DISPATCH CARRIER:</span>
                  <span>{diff <= 0 ? 'FREE GROUND COURIER' : 'JNE / DOMESTIC GROUND'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-primary pt-2 border-t border-hairline">
                  <span>TOTAL:</span>
                  <span>{FORMAT_AMOUNT(totalPriceIDR)}</span>
                </div>
              </div>

              {/* Primary CTA: Checkout via WhatsApp */}
              <button
                type="button"
                onClick={handleWhatsAppCheckout}
                disabled={isSubmittingOrder}
                className="w-full bg-primary text-white py-3.5 px-4 font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center space-x-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{isSubmittingOrder ? 'OPENING WHATSAPP...' : 'CHECKOUT VIA WHATSAPP'}</span>
              </button>

            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};
