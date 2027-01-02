const steps = [
  { id: "cart", label: "Cart", icon: "bag-happy.svg", viewBox: "0 0 48 48" },
  { id: "checkout", label: "Checkout", icon: "truck.svg", viewBox: "0 0 32 32" },
  { id: "payment", label: "Payment", icon: "card.svg", viewBox: "0 0 32 32" },
];

export function renderStepper(currentStep = "cart") {
  const currentIndex = steps.findIndex(step => step.id === currentStep);

  if (currentIndex === -1) {
    throw new Error(`Unknown checkout step: ${currentStep}`);
  }

  const items = steps.map((step, index) => {
    const state = index < currentIndex
      ? "step-completed"
      : index === currentIndex ? "step-active" : "step-pending";

    const icon = new URL(`../../assets/icons/${step.icon}`, import.meta.url);
    icon.hash = step.id;

    return /* HTML */ `
      <li class="${state}" ${index === currentIndex ? 'aria-current="step"' : ""}>
        <span>
          <svg aria-hidden="true" focusable="false" viewBox="${step.viewBox}">
            <use href="${icon.href}"></use>
          </svg>
        </span>
        <span>${step.label}</span>
      </li>
    `;
  }).join("");

  return /* HTML */ `
    <div aria-label="Checkout progress" class="relative mx-auto max-w-104">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-5 right-5 left-5 h-px sm:top-9 sm:right-9 sm:left-9 bg-neutral-400"
      >
        <span class="block h-full bg-primary/60" style="width: ${currentIndex / (steps.length - 1) * 100}%"></span>
      </div>
      <ol aria-label="Checkout steps" class="relative flex items-start justify-between text-[10px] sm:text-sm">
        ${items}
      </ol>
    </div>
  `;
}
