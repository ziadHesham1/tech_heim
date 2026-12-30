import {
    categories,
    getProducts,
    searchProducts,
    filterByValues,
    sortProducts
} from "../services/products.service.js";

import { addToCart, getCartCount } from "../services/cart.service.js";
import { createProductCard } from "../components/product-card.js";
import { showToast } from "../components/toast.js";
import { getFinalPrice, getDiscount } from "../utils/format.js";


const byId = id => document.getElementById(id);
const pageSize = 18;

let filters, search;
let products = [];
let ranges = [];


// Update cart counter
function updateCartCount() {
    const badge = byId("cart-count");

    if (badge) {
        badge.textContent = getCartCount();
    }
}


// Create a button
function button(parent, text, action) {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.textContent = text;
    btn.addEventListener("click", action);

    parent.append(btn);

    return btn;
}

// Category and brand checkboxes
function addOptions(key, options) {
    for (const [value, label] of options) {

        const count = products.filter(p => p[key] === value).length;

        const row = document.createElement("label");
        row.className = "flex items-center gap-2 py-1";

        const box = document.createElement("input");

        box.type = "checkbox";
        box.name = key;
        box.value = value;

        row.append(box, `${label} (${count})`);

        byId(key).append(row);
    }
}

// Categories navigation
function addCategories() {
    byId("categories").addEventListener("click", event => {

        const tab = event.target.closest("button");

        if (!tab) return;

        const boxes = filters.querySelectorAll('[name="category"]');

        for (const box of boxes) {
            box.checked = box.value === tab.dataset.key;
        }

        render();
    });
}

// Price, rating and discount filters
function addRange(label, max, step, getValue) {

    const template = byId("range-template");
    const group = template.content.firstElementChild.cloneNode(true);

    group.querySelector("summary").textContent = label;

    const inputs = group.querySelectorAll("input");
    const track = group.querySelector(".slider");

    const [low, high, left, right] = inputs;

    for (const input of inputs) {
        input.min = 0;
        input.max = max;
        input.step = step;

        input.ariaLabel += " " + label +
            (input.type === "range" ? " slider" : "");
    }

    low.defaultValue = left.defaultValue = 0;
    high.defaultValue = right.defaultValue = max;

    byId("ranges").append(group);


    // Synchronize numbers and sliders
    function sync(input) {

        if (input === low) left.value = low.value || 0;
        if (input === high) right.value = high.value || max;

        // Prevent sliders from crossing
        if (+left.value > +right.value) {

            if (input === low || input === left) {
                left.value = right.value;
            } else {
                right.value = left.value;
            }
        }

        if (input !== low) low.value = left.value;
        if (input !== high) high.value = right.value;

        track.style.setProperty("--start", left.value / max * 100 + "%");
        track.style.setProperty("--end", right.value / max * 100 + "%");

        left.style.zIndex = +left.value === max ? 1 : 0;
    }


    function reset() {
        left.value = 0;
        right.value = max;
        sync();
    }

    group.addEventListener("input", event => sync(event.target));
    group.addEventListener("focusout", () => sync());

    reset();

    return { label, max, getValue, left, right, reset };
}


// Selected filter tags
function chip(text, remove) {
    button(byId("chips"), text + "  ×", () => {
        remove();
        render();
    });
}

// Search, filter and sort
function getResults() {

    const selected = new FormData(filters);
    const keys = selected.getAll("category");

    // Search
    let result = searchProducts(products, search.value);

    // Category and brand
    result = filterByValues(result, "category", keys);
    result = filterByValues(result, "brand", selected.getAll("brand"));


    // Active category
    for (const tab of byId("categories").children) {

        const key = tab.dataset.key;

        tab.setAttribute(
            "aria-pressed",
            key === "all" ? !keys.length : keys.includes(key)
        );
    }

    // Selected filters
    byId("chips").replaceChildren();

    for (const box of filters.querySelectorAll("[name]:checked")) {

        const text = box.name === "category"
            ? categories[box.value]
            : box.value;

        chip(text, () => box.checked = false);
    }

    // Stock
    const stock = byId("stock");

    if (stock.checked) {
        result = result.filter(p => p.stock > 0);

        chip("In stock only", () => stock.checked = false);
    }

    // Price, rating and discount
    for (const range of ranges) {

        const min = +range.left.value;
        const max = +range.right.value;

        if (min === 0 && max === range.max) continue;

        result = result.filter(product => {

            const value = range.getValue(product);

            return value >= min && value <= max;
        });

        chip(`${range.label} ${min}–${max}`, range.reset);
    }

    // Sorting
    return sortProducts(result, byId("sort").value);
}

// Product card
function productCard(product) {

    const card = createProductCard(product);
    const cart = card.querySelector("[data-add-to-cart]");

    cart.disabled = product.stock <= 0;

    cart.style.cursor = cart.disabled ? "not-allowed" : "pointer";

    cart.ariaLabel = cart.disabled
        ? "Out of stock"
        : `Add ${product.title} to cart`;

    cart.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M2 3h3l3 13h11l3-10H6M9 20h1m8 0h1"
                stroke-width="2"/>
        </svg>
    `;

    // Add to cart
    cart.addEventListener("click", () => {

        try {
            if (!addToCart(product)) {
                return showToast("No more units available", "error");
            }

            updateCartCount();

            showToast(product.title + " added to cart");

        } catch {
            showToast("Could not save your cart", "error");
        }
    });

    // Laptop image size
    if (product.category === "laptops") {
        card.querySelector("img").classList.add("laptop-photo");
    }

    return card;
}

// Display products and pagination
function render(page = 1) {

    const result = getResults();

    const start = (page - 1) * pageSize;
    const visible = result.slice(start, start + pageSize);

    byId("grid").replaceChildren(...visible.map(productCard));

    // Empty state
    byId("status").textContent = result.length
        ? ""
        : "No products found. Try another search or clear your filters.";

    // Pagination
    const pages = byId("pages");
    const total = Math.ceil(result.length / pageSize);

    pages.replaceChildren();

    if (total <= 1) return;

    function go(number) {
        render(number);
        byId("catalog").scrollIntoView();
    }

    // Previous page
    if (page > 1) {
        button(pages, "←", () => go(page - 1)).ariaLabel = "Previous page";
    }

    // Page numbers
    for (let i = 1; i <= total; i++) {

        const btn = button(pages, i, () => go(i));

        if (i === page) {
            btn.setAttribute("aria-current", "page");
        }
    }

    // Next page
    if (page < total) {
        button(pages, "→", () => go(page + 1)).ariaLabel = "Next page";
    }
}

// Load products from DummyJSON
async function load() {

    byId("retry").hidden = true;
    byId("status").textContent = "Loading products…";

    try {
        products = await getProducts();

    } catch {
        byId("status").textContent = "Could not load products.";
        byId("retry").hidden = false;

        showToast("Unable to reach DummyJSON", "error");

        return;
    }

   // Categories
    addCategories();

    addOptions("category", Object.entries(categories));

    // Unique brands
    const brands = [
        ...new Set(products.map(p => p.brand).filter(Boolean))
    ].sort();

    addOptions("brand", brands.map(name => [name, name]));

    // Range filters
    const maxPrice = Math.ceil(
        Math.max(2000, ...products.map(getFinalPrice))
    );

    const maxDiscount = Math.max(20, ...products.map(getDiscount));

    ranges = [
        addRange("Price ($)", maxPrice, 0.01, getFinalPrice),
        addRange("Rating", 5, 0.01, p => p.rating),
        addRange("Discount (%)", maxDiscount, 1, getDiscount)
    ];

    // Events
    search.addEventListener("input", () => render());

    filters.addEventListener("input", () => render());

    byId("sort").addEventListener("change", () => render());

    filters.addEventListener("submit", event => event.preventDefault());

    // Clear all filters
    filters.addEventListener("reset", () => {

        search.value = "";

        ranges.forEach(range => range.reset());

        requestAnimationFrame(() => render());
    });

    render();
}

// Initialize products page
export function init() {

    filters = byId("filters");
    search = byId("search");

    // Mobile filters
    const toggle = byId("toggle");

    toggle.addEventListener("click", () => {

        const hidden = filters.classList.toggle("hidden");

        toggle.setAttribute("aria-expanded", !hidden);
    });

    // Retry loading
    byId("retry").addEventListener("click", load);

    // Cart counter
    updateCartCount();

    // Load products
    return load();
}