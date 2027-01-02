import { renderStepper } from "../components/stepper.js";
import { renderPaymentDetails } from "../components/payment-details.js";

document.getElementById("progress-stepper").innerHTML = renderStepper("cart");

// Sample amounts for the layout preview; replace with cart totals later.
document.getElementById("payment-details").innerHTML = renderPaymentDetails({
  subtotal: 519.52,
  discount: 111.87,
  shipping: 22.50,
  buttonText: "Proceed to checkout",
});

var cartItems = document.getElementById("cart-items");
var data = [
  {
    id: 78,
    title: "Apple MacBook Pro 14 Inch Space Grey",
    price: 1999.99,
    discountPercentage: 4.69,
    stock: 24,
    warrantyInformation: "3 year warranty",
    shippingInformation: "Ships in 2 weeks",
    availabilityStatus: "In Stock",
    minimumOrderQuantity: 1,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
  },
];
// Repeat the sample product for the cart layout preview.
data = Array.from({ length: 3 }, () => ({ ...data[0] }));

function createCartItem(item) {
  const discountPrice = (
    item.price *
    (1 - item.discountPercentage / 100)
  ).toFixed(2);
  return /* HTML */ `
    <div class="cart-item flex items-center shadow-lg rounded-base p-3">
      <div class="cart-item-image shrink-0">
        <img class="w-30 sm:w-44" src="${item.thumbnail}" alt="" />
      </div>
      <div class="cart-item-info flex-1 min-w-0">
        <p class="text-base font-medium truncate">${item.title}</p>
        <div class="cart-item-details text-[10px] text-muted font-semibold">
          <div class="cart-item-shipping flex">
            <img src="../assets/icons/cart-item/truck.svg" alt="" />
            <p class="m-1">${item.shippingInformation}</p>
          </div>
          <div class="cart-item-stock flex">
            <img src="../assets/icons/cart-item/shop.svg" alt="" />
            <p class="ml-1">${item.stock > 0 ? "in stock" : "out of stock"}</p>
          </div>
          <div class="cart-item-warranty flex">
            <img src="../assets/icons/cart-item/verify.svg" alt="" />
            <p class="m-1">${item.warrantyInformation}</p>
          </div>
        </div>
        <div class="cart-item-footer flex w-full flex-col sm:flex-row justify-between">
          <p>
            <span class="p-2 line-through text-muted text-xs">
              $ ${item.price} </span
            >$${discountPrice}
          </p>
          <div class="cart-item-actions flex items-center gap-2">
            <button type="button" aria-label="Remove item">
              <img src="../assets/icons/cart-item/trash.svg" alt="" />
            </button>
            <div
              class="cart-item-quantity flex w-14 items-center justify-between gap-2 border-b border-muted text-muted"
            >
              <button type="button" aria-label="Decrease quantity">-</button>
              <span>1</span>
              <button type="button" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
let html = "";
for (const item of data) {
  html += createCartItem(item);
}
cartItems.innerHTML = html;



document
  .querySelector("#payment-details [data-payment-action]")
  .addEventListener("click", () => {
    window.location.href = "./checkout.html";
  });