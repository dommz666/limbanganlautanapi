// Render the actual components in both languages without a browser dependency.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => {
    const source = fs.readFileSync(filename, 'utf8');
    module._compile(ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText, filename);
  };
}
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { LanguageProvider } = require('../src/i18n/LanguageContext.tsx');
const { translations } = require('../src/i18n/translations.ts');
const { PRODUCTS } = require('../src/data/products.ts');
const cart = require('../src/context/CartContext.tsx');
cart.useCart = () => ({
  items: [{ product: PRODUCTS[0], quantity: 2 }], totalItems: 2, totalPriceIDR: 80000,
  isCartOpen: true, setIsCartOpen() {}, updateQuantity() {}, removeItem() {}, addItem() {},
});
const components = {
  Header: { activeTab: 'home', isAtTop: true },
  Footer: {}, BrandSection: {}, JournalSection: {}, SafetySection: {},
  AboutJamesBoogie: {}, TripleFeatureBanners: {}, CartDrawer: {},
  ProductDetailModal: { product: PRODUCTS[5] }, SearchModal: { isOpen: true },
  FilterBar: { categories: ['ALL', 'BOMB SMOKE'], activeCategory: 'ALL', totalCount: 7, gridCols: 4 },
};
function render(language) {
  global.localStorage = { getItem: () => language };
  return Object.entries(components).map(([name, props]) => {
    const Component = require('../src/components/' + name + '.tsx')[name];
    return renderToStaticMarkup(React.createElement(LanguageProvider, null, React.createElement(Component, props)));
  }).join('');
}
const english = render('en');
const indonesian = render('id');
assert.match(english, /SHIPPING DETAILS:/);
assert.match(english, /DELIVERY ADDRESS/);
assert.match(english, /BLUE SMOKE STICK/);
assert.match(english, /FLARE &amp; SMOKE PRODUCT CATALOG/);
assert.doesNotMatch(english, /Penyedia flare|ALAMAT TUJUAN|TENTANG TOKO|KIRIM PESANAN/);
assert.match(indonesian, /DETAIL PENGIRIMAN:/);
assert.match(indonesian, /ALAMAT TUJUAN/);
assert.match(indonesian, /TENTANG TOKO/);
assert.match(indonesian, /TAMBAH BARANG/);
assert.match(indonesian, /PANDUAN KESELAMATAN/);
assert.match(english, /Rp 80.000/);
assert.match(indonesian, /Rp 80.000/);
for (const [key, values] of Object.entries(translations)) {
  assert.ok(values.en && values.id, `Missing translation for ${key}`);
}
assert.equal(render(null), english, 'English should be the default');
console.log('Bilingual component rendering, default language, prices, and dictionary coverage passed.');
