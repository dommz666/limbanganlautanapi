import React from 'react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'shop' | 'journal' | 'brand' | 'safety') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black text-white pt-12 pb-8 px-6 md:px-8 lg:px-12 w-full border-t border-white/10 select-none">
      <div className="w-full">
        {/* Simple 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/10 pb-10">
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <h2 className="text-base md:text-lg font-bold uppercase tracking-wider font-sans">
              LIMBANGAN LAUTAN API
            </h2>
            <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-xs">
              Rock n Roll Fire Works Store — 2025. Penyedia flare, parachute rocket, dan smoke bomb. Limbangan, Garut — Jawa Barat.
            </p>
          </div>

          {/* Col 2: Menu */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white font-sans">
              NAVIGASI
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider text-neutral-400 font-mono">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white uppercase transition-colors text-left"
                >
                  HOME
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:text-white uppercase transition-colors text-left"
                >
                  KATALOG PRODUK
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('safety')}
                  className="hover:text-accent uppercase transition-colors text-left font-bold"
                >
                  SAFETY [18+]
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white font-sans">
              PEMESANAN
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider text-neutral-400 font-mono">
              <li>
                <a
                  href="https://wa.me/62882000489477?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20pemesanan%20produk.%20Mohon%20informasi%20stok%2C%20ongkir%2C%20dan%20metode%20pembayaran."
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white uppercase transition-colors inline-block"
                >
                  WHATSAPP ORDER &rarr;
                </a>
              </li>
              <li className="text-neutral-500 uppercase">
                COD / TRANSFER / JALUR DARAT
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-footer Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-neutral-500 gap-3 font-mono">
          <div>
            &copy; {new Date().getFullYear()} Limbangan Lautan Api — Rock n Roll Fire Works Store.
          </div>
          <div>
            LIMBANGAN, GARUT &bull; 18+ OUTDOOR USE ONLY
          </div>
        </div>
      </div>
    </footer>
  );
};
