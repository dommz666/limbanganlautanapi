import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';

export const BrandSection: React.FC<{ onExploreShop: () => void }> = ({ onExploreShop }) => {
  const { t } = useLanguage();
  return (
    <section className="w-full bg-white border-b border-hairline py-12 md:py-20 px-4 md:px-8 select-none">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-secondary tracking-widest uppercase">{t("ABOUT // STORE INFORMATION")}</div>
            <h2 className="text-3xl md:text-5xl font-black text-primary tracking-tight uppercase">
              LIMBANGAN LAUTAN API
            </h2>
          </div>
          <div className="font-mono text-xs text-secondary">{t("LIMBANGAN, GARUT // JAWA BARAT")}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 font-mono text-xs">
            <div className="text-[10px] text-secondary uppercase font-bold tracking-wider">{t("TENTANG TOKO")}</div>
            <h3 className="text-2xl font-black text-primary font-sans uppercase tracking-tight">{t("KATALOG PRODUK FLARE DAN ASAP")}</h3>
            <p className="text-secondary leading-relaxed font-sans text-sm">{t("Limbangan Lautan Api menyediakan pilihan flare, parachute rocket, dan produk asap. Informasi stok dan pemesanan dapat dikonfirmasi melalui WhatsApp.")}</p>
            <p className="text-secondary leading-relaxed font-sans text-sm">{t("Pilih produk di katalog, masukkan ke keranjang, lalu kirim rincian pesanan melalui WhatsApp untuk konfirmasi stok, ongkir, dan metode pembayaran.")}</p>
          </div>

          <div className="aspect-[4/3] bg-surface border border-hairline overflow-hidden">
            <img
              src="/images/flare-dns-box.jpeg"
              alt={t("Produk Red Flare DNS Lantern")}
              className="w-full h-full object-contain object-center bg-black"
            />
          </div>
        </div>

        <div className="border border-hairline p-6 md:p-10 bg-surface space-y-6">
          <div className="border-b border-hairline pb-4 font-mono">
            <span className="text-xs text-primary font-bold">{t("CARA PEMESANAN")}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="space-y-2">
              <div className="text-primary font-bold uppercase">{t("01 // PILIH PRODUK")}</div>
              <p className="text-secondary leading-relaxed">{t("Lihat pilihan produk dan harga pada katalog.")}</p>
            </div>
            <div className="space-y-2">
              <div className="text-primary font-bold uppercase">{t("02 // KIRIM PESANAN")}</div>
              <p className="text-secondary leading-relaxed">{t("Kirim rincian keranjang melalui WhatsApp.")}</p>
            </div>
            <div className="space-y-2">
              <div className="text-primary font-bold uppercase">{t("03 // KONFIRMASI")}</div>
              <p className="text-secondary leading-relaxed">{t("Konfirmasi stok, ongkir, dan pembayaran dengan admin.")}</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={onExploreShop}
            className="px-8 py-4 bg-primary text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
          >{t("LIHAT KATALOG PRODUK")}</button>
        </div>
      </div>
    </section>
  );
};
