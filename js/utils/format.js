export function formatPrice(price) {
  return price.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function getDiscount(product) {
  return product.discountPercentage; //Math.round(product.discountPercentage || 0);
}

export function getFinalPrice(product) {
  const discount = getDiscount(product);
  return Math.round(product.price * (100 - discount)) / 100;
}
