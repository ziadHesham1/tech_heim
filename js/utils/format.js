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

export function DateFormatter(date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function CapitalizeString(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
