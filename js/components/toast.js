const VISIBLE_TIME = 3000;

const colors = {
    success: "bg-success",
    error: "bg-error",
};

function getContainer() {
    let container = document.querySelector("#toast-container");

    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className =
            "pointer-events-none fixed inset-x-4 top-4 z-50 flex flex-col items-center gap-2";
        container.setAttribute("aria-live", "polite"); // screen readers read new messages
        document.body.append(container);
    }

    return container;
}

// Usage: showToast("Added to cart") or showToast("Wrong password", "error")
export function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `max-w-sm rounded-base px-4 py-3 text-white shadow-lg transition duration-300 ${colors[type] || colors.success}`;
    toast.textContent = message;
    getContainer().append(toast);

    // Slide in from above
    toast.animate(
        [{ opacity: 0, transform: "translateY(-16px)" }, { opacity: 1, transform: "none" }],
        { duration: 300, easing: "ease-out" },
    );

    // Fade out after 3 seconds, then remove it from the page
    setTimeout(() => {
        toast.classList.add("opacity-0");
        setTimeout(() => toast.remove(), 300);
    }, VISIBLE_TIME);
}
