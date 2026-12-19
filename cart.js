export function addCartItem(items, product, quantity = 1) {
  const existing = items.find((item) => item.id === product.id);
  return existing
    ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
    : [...items, { ...product, quantity }];
}

export function setCartItemQuantity(items, id, quantity) {
  return quantity < 1
    ? removeCartItem(items, id)
    : items.map((item) => item.id === id ? { ...item, quantity } : item);
}

export function removeCartItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function getCartCount(items) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getCartSubtotal(items) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}