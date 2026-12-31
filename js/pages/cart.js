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
function createCartItem(item) {
  const discountPrice = (
    item.price *
    (1 - item.discountPercentage / 100)
  ).toFixed(2);
  return /* HTML */ `
    <div class="cart-item flex items-center shadow-lg rounded-base p-3">
      <div class="shrink-0">
        <img class="w-30 sm:w-44" src="${item.thumbnail}" alt="" />
      </div>
      <div class="min-w-0">
        <p class="text-base font-medium truncate">${item.title}</p>
        <div class="text-[10px] text-[#717171] font-semibold">
          <div class="flex">
            <img src="../assets/icons/cart-item/truck.svg" alt="" />
            <p class="m-1">${item.shippingInformation}</p>
          </div>
          <div class="flex">
            <img src="../assets/icons/cart-item/shop.svg" alt="" />
            <p class="ml-1">${item.stock > 0 ? "in stock" : "out of stock"}</p>
          </div>
          <div class="flex">
            <img src="../assets/icons/cart-item/verify.svg" alt="" />
            <p class="m-1">${item.warrantyInformation}</p>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row justify-between  ">
          <p>
            <span class="p-2 line-through text-[#717171] text-xs">
              $ ${item.price} </span
            >$${discountPrice}
          </p>
          <div class="flex items-center gap-2">
            <button type="button" aria-label="Remove item">
              <img src="../assets/icons/cart-item/trash.svg" alt="" />
            </button>
            <div
              class="flex w-14 items-center justify-between gap-2 border-b border-[#717171] text-[#717171]"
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
