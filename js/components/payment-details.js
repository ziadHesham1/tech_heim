import { formatPrice } from "../utils/format.js";

export function renderPaymentDetails({
  subtotal,
  discount = 0,
  shipping = 0,
  buttonText = "Proceed to checkout",
}) {
  const total = subtotal - discount + shipping;
  // Treat the button label as text when inserting it into the HTML.
  const label = buttonText.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

  return /* HTML */ `
    <div class="border rounded-base border-[#EDEDED] p-4">
      <h2 class="font-medium text-2xl leading-7.25 text-foreground">
        Payment Details
      </h2>
      <dl class="font-light text-sm leading-4.25 text-muted mt-6 space-y-3">
        <div class="flex justify-between">
          <dt>Subtotal</dt>
          <dd>${formatPrice(subtotal)}</dd>
        </div>
        <div class="flex justify-between">
          <dt>Discount</dt>
          <dd>-${formatPrice(discount)}</dd>
        </div>
        <div class="flex justify-between">
          <dt>Shipment cost</dt>
          <dd>${formatPrice(shipping)}</dd>
        </div>
        <div class="mt-3 flex justify-between border-t border-border pt-3 text-base font-medium leading-4.75 text-[#2D2D2D]">
          <dt>Grand Total</dt>
          <dd>${formatPrice(total)}</dd>
        </div>
      </dl>
      <button
        type="button"
        data-payment-action
        class="w-full bg-primary text-white py-2.5 rounded-lg mt-6 hover:bg-blue-700 cursor-pointer"
      >
        ${label}
      </button>
    </div>
  `;
}
