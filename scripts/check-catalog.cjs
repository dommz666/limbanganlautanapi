const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, filename);
}
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { PRODUCTS, FORMAT_PRICE, FORMAT_AMOUNT } = require('../src/data/products.ts');
const { CartProvider, useCart } = require('../src/context/CartContext.tsx');
require('../src/context/CartContext.tsx').useCart = () => ({ ...useCart(), isCartOpen: true });
const { LanguageProvider } = require('../src/i18n/LanguageContext.tsx');
const { ProductCard } = require('../src/components/ProductCard.tsx');
const { ProductDetailModal } = require('../src/components/ProductDetailModal.tsx');
const { CartDrawer } = require('../src/components/CartDrawer.tsx');
const newProducts = PRODUCTS.filter(p => p.category === 'GATLING GUN');
assert.deepEqual(newProducts.map(p => p.name), ['GATLING GUN PEGASUS 285 SHOOT', 'GATLING GUN TOP BAZOOKA 668 SHOOT']);
for (const product of newProducts) {
  assert.equal(product.priceIDR, null);
  assert.equal(FORMAT_PRICE(product), '');
  assert.equal(FORMAT_PRICE(product, 3), '');
  for (const path of [product.imagePackshot, ...product.gallery]) assert.ok(fs.existsSync('public' + path));
}
assert.equal(FORMAT_AMOUNT(null), '');
assert.equal(FORMAT_PRICE(PRODUCTS[0], 2), 'Rp 80.000');
assert.equal(FORMAT_PRICE({ ...newProducts[0], priceIDR: 125000 }, 2), 'Rp 250.000');
function renderCart(items, product) {
  global.localStorage = { getItem: key => key === 'JB_PYRO_CART_V2' ? JSON.stringify(items) : 'en' };
  let total;
  function Content() {
    const cart = useCart();
    total = cart.totalPriceIDR;
    return React.createElement(React.Fragment, null,
      product && React.createElement(ProductCard, { product, onSelectProduct() {} }),
      product && React.createElement(ProductDetailModal, { product, onClose() {} }),
      React.createElement(CartDrawer, { onContinueShopping() {} }));
  }
  const markup = renderToStaticMarkup(React.createElement(LanguageProvider, null,
    React.createElement(CartProvider, null, React.createElement(Content))));
  return { total, markup };
}
assert.equal(renderCart([{ product: PRODUCTS[0], quantity: 2 }]).total, 80000);
for (const product of newProducts) {
  const result = renderCart([{ product, quantity: 2 }], product);
  assert.equal(result.total, null);
  assert.match(result.markup, new RegExp(product.name));
  assert.doesNotMatch(result.markup, /Rp |NaN|undefined|\/\/ RP/);
  assert.equal(renderCart([{ product: PRODUCTS[0], quantity: 1 }, { product, quantity: 1 }]).total, null);
}
console.log('New catalog names, assets, blank prices, manual price entry, and cart totals passed.');
