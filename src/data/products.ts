import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'jb-bl026-mt056',
    name: 'RED FLARE DNS 1 PCS',
    category: 'FLARE',
    priceIDR: 40000,
    status: 'AVAILABLE',
    description: 'RED FLARE DNS Lantern, varian isi 1 pcs.',
    imagePackshot: '/images/flare-dns.webp.jpeg',
    gallery: [
      '/images/flare-dns.webp.jpeg'
    ],
  },
  {
    id: 'jb-bl026-hd082',
    name: "RED FLARE DNS 2 PCS",
    category: 'FLARE',
    priceIDR: 80000,
    status: 'AVAILABLE',
    description: 'RED FLARE DNS Lantern, varian isi 2 pcs.',
    imagePackshot: '/images/flare-dns-2pcs.webp.jpeg',
    gallery: [
      '/images/flare-dns-2pcs.webp.jpeg'
    ],
  },
  {
    id: 'jb-vnt-01',
    name: 'RED FLARE DNS LANTERN BOX',
    category: 'FLARE',
    priceIDR: 140000,
    status: 'AVAILABLE',
    description: 'RED FLARE DNS Lantern dalam kemasan box.',
    imagePackshot: '/images/flare-dns-box.jpeg',
    gallery: [
      '/images/flare-dns-box.jpeg'
    ],
  },
  {
    id: 'pd-flr-01',
    name: 'RED FLARE DNS LANTERN KARTON',
    category: 'FLARE',
    priceIDR: 3120000,
    status: 'AVAILABLE',
    description: 'RED FLARE DNS Lantern dalam kemasan karton.',
    imagePackshot: '/images/flare-dns-karton-box.webp',
    gallery: [
      '/images/flare-dns-karton-box.webp'
    ]
  },
  {
    id: 'pd-smk-02',
    name: 'PARACHUTE ROCKET MK8',
    category: 'FLARE',
    priceIDR: 65000,
    status: 'SOLD OUT',
    description: 'Parachute Rocket MK8.',
    imagePackshot: '/images/parachute-rocket-mk8.jpeg',
    gallery: [
      '/images/parachute-rocket-mk8.jpeg'
    ]
  },
  {
    id: 'jb-ac-bag',
    name: 'TONGKAT ASAP FULL BIRU',
    category: 'BOMB SMOKE',
    priceIDR: 55000,
    status: 'AVAILABLE',
    description: 'Tongkat asap warna biru.',
    imagePackshot: '/images/tongkat-asap-biru.jpeg',
    gallery: [
      '/images/tongkat-asap-biru.jpeg'
    ]
  },
  {
    id: 'jb-ac-whistle',
    name: 'STICK ASAP WARNA-WARNI',
    category: 'BOMB SMOKE',
    priceIDR: 50000,
    status: 'AVAILABLE',
    description: 'Stick asap warna-warni.',
    imagePackshot: '/images/stick-asap-warna-warni.jpeg',
    gallery: [
      '/images/stick-asap-warna-warni.jpeg'
    ]
  },
  {
    id: 'gatling-gun-pegasus-285',
    name: 'GATLING GUN PEGASUS 285 SHOOT',
    category: 'GATLING GUN',
    priceIDR: null,
    status: 'SOLD OUT',
    description: 'Gatling Gun Pegasus 285 Shoot.',
    imagePackshot: '/images/gatling-gun-pegasus-285-shoot.jpeg',
    gallery: ['/images/gatling-gun-pegasus-285-shoot.jpeg'],
  },
  {
    id: 'gatling-gun-top-bazooka-668',
    name: 'GATLING GUN TOP BAZOOKA 668 SHOOT',
    category: 'GATLING GUN',
    priceIDR: null,
    status: 'SOLD OUT',
    description: 'Gatling Gun Top Bazooka 668 Shoot.',
    imagePackshot: '/images/gatling-gun-top-bazooka-668-shoot.jpeg',
    gallery: ['/images/gatling-gun-top-bazooka-668-shoot.jpeg'],
  },
];

export const FORMAT_PRICE = (product: Product, quantity = 1): string => {
  return FORMAT_AMOUNT(product.priceIDR === null ? null : product.priceIDR * quantity);
};

export const FORMAT_AMOUNT = (amountIDR: number | null): string => {
  return amountIDR === null ? '' : 'Rp ' + amountIDR.toLocaleString('id-ID');
};
