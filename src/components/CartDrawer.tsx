import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FORMAT_AMOUNT } from '../data/products';
import { CloseIcon, PlusIcon, MinusIcon, WhatsAppIcon } from './Icons';

export const CartDrawer: React.FC = () => {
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
  const [customerLocation, setCustomerLocation] = useState('');
  const [isConfirmed18, setIsConfirmed18] = useState(false);

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD_IDR = 750000;
  const diff = FREE_SHIPPING_THRESHOLD_IDR - totalPriceIDR;
  const progressPercent = Math.min(100, Math.round((totalPriceIDR / FREE_SHIPPING_THRESHOLD_IDR) * 100));

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    if (!isConfirmed18) {
      alert('Silakan konfirmasi bahwa Anda berusia minimal 18 tahun.');
      return;
    }

    const name = customerName.trim() || '-';
    const location = customerLocation.trim() || '-';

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
    message += `*Kota tujuan:* ${location}\n`;
    message += `*Ongkir:* ${diff <= 0 ? 'Gratis, mohon konfirmasi' : 'Mohon diinformasikan'}\n`;
    message += `*Konfirmasi usia:* Saya berusia 18 tahun ke atas.\n\n`;
    message += `Mohon konfirmasi ketersediaan stok, ongkir, dan metode pembayaran. Terima kasih.`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/62882000489477?text=${encoded}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Semi-transparent backdrop */}
      <div
        className="absolute inset-0 bg-black/60 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Slide-over panel: ZERO border-radius, 1px solid #0A0A0A left border */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 md:pl-10">
        <div className="w-screen max-w-md bg-white border-l border-primary flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-hairline flex items-center justify-between bg-white">
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sm uppercase tracking-tight text-primary">
                CART MANIFEST
              </span>
              <span className="font-mono text-xs text-secondary">
                [{totalItems.toString().padStart(2, '0')} ITEMS]
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-secondary hover:text-primary transition-colors border border-hairline hover:border-primary"
              aria-label="Close cart"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (James Boogie feature) */}
          <div className="bg-surface p-3 border-b border-hairline font-mono text-xs">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-secondary mb-1.5">
              <span>
                {diff <= 0
                  ? 'FREE DOMESTIC SHIPPING UNLOCKED'
                  : `ADD ${FORMAT_AMOUNT(Math.max(0, diff))} FOR FREE SHIPPING`}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-hairline h-1.5 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-grow overflow-y-auto divide-y divide-hairline">
            {items.length === 0 ? (
              <div className="py-24 px-6 text-center space-y-3 font-mono">
                <p className="text-xs text-secondary uppercase tracking-widest">
                  [BAG IS EMPTY // NO ARTICLES SELECTED]
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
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
                  <div className="flex-grow flex flex-col justify-between">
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
                    <div className="flex items-center justify-between pt-2 border-t border-hairline mt-2">
                      <div className="flex items-center border border-hairline">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 text-secondary hover:text-primary transition-colors hover:bg-surface"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs px-2.5 text-primary font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 text-secondary hover:text-primary transition-colors hover:bg-surface"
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
            <div className="p-5 border-t border-primary bg-white space-y-4">
              {/* WhatsApp Checkout Fields */}
              <div className="space-y-2 border border-hairline p-3 bg-surface font-mono text-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  DISPATCH REQUISITION DETAILS:
                </div>
                <input
                  type="text"
                  placeholder="CONSIGNEE NAME (OPTIONAL)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-white border border-hairline px-2.5 py-1.5 text-xs font-mono uppercase text-primary placeholder:text-secondary/60 focus:outline-none focus:border-primary"
                />
                <input
                  type="text"
                  placeholder="CITY / PROVINCE (E.G. JAKARTA / BANDUNG)"
                  value={customerLocation}
                  onChange={(e) => setCustomerLocation(e.target.value)}
                  className="w-full bg-white border border-hairline px-2.5 py-1.5 text-xs font-mono uppercase text-primary placeholder:text-secondary/60 focus:outline-none focus:border-primary"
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
                onClick={handleWhatsAppCheckout}
                className="w-full bg-primary text-white py-3.5 px-4 font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors flex items-center justify-center space-x-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>CHECKOUT VIA WHATSAPP</span>
              </button>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};
