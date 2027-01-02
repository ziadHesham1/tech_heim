import { renderStepper } from "../components/stepper.js";
import { renderPaymentDetails } from "../components/payment-details.js";

document.getElementById("progress-stepper").innerHTML = renderStepper("checkout");

// Sample amounts for the layout preview; replace with cart totals later.
document.getElementById("payment-details").innerHTML = renderPaymentDetails({
  subtotal: 519.52,
  discount: 111.87,
  shipping: 22.50,
  buttonText: "Proceed to payment",
});
