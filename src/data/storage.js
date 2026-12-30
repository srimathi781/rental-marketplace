import defaultProducts from './products';

export function getProducts() {
  const saved = localStorage.getItem('rh_products');
  if (!saved) {
    localStorage.setItem('rh_products', JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  return JSON.parse(saved);
}
export function saveProducts(products) {
  localStorage.setItem('rh_products', JSON.stringify(products));
}
export function getCart() { return JSON.parse(localStorage.getItem('rh_cart') || '[]'); }
export function saveCart(cart) { localStorage.setItem('rh_cart', JSON.stringify(cart)); }
export function getFavourites() { return JSON.parse(localStorage.getItem('rh_favourites') || '[]'); }
export function saveFavourites(items) { localStorage.setItem('rh_favourites', JSON.stringify(items)); }
export function getOrders() { return JSON.parse(localStorage.getItem('rh_orders') || '[]'); }
export function saveOrders(items) { localStorage.setItem('rh_orders', JSON.stringify(items)); }
