import { formatPrice, getDiscount, getFinalPrice } from "../utils/format.js";

const detailsPage = new URL("../../pages/product-details.html", import.meta.url);


export function createProductCard(product) {
    const discount = getDiscount(product);

    const card = document.createElement("article");
    card.className =
        "group relative flex flex-col overflow-hidden rounded-base border border-border/40 bg-background p-4 text-foreground shadow-sm transition-shadow hover:shadow-lg";

    
    card.innerHTML = `
        <span data-discount class="absolute left-0 top-4 z-10 rounded-r-base bg-secondary/20 px-2 py-1 text-sm text-secondary"></span>

        <div class="aspect-4/3 overflow-hidden rounded-base">
            <img data-image loading="lazy" class="size-full object-contain transition-transform duration-300 group-hover:scale-110">
        </div>

        <div class="my-4 h-px bg-linear-to-r from-transparent via-border to-transparent group-hover:via-primary"></div>

        <h3 class="truncate group-hover:text-primary">
            <a data-link class="after:absolute after:inset-0"></a>
        </h3>

        
        <div class="relative mt-4">
            <div class="flex min-h-11 items-end justify-between gap-2 transition-opacity group-hover:opacity-0 group-has-[button:focus-visible]:opacity-0">
                <div>
                    <del data-old-price class="block text-xs opacity-60"></del>
                    <span data-price class="block font-medium"></span>
                </div>
                <span class="flex items-center gap-1 text-sm font-medium text-primary">
                    <span aria-hidden="true">★</span>
                    <span class="sr-only">Rating</span>
                    <span data-rating></span>
                </span>
            </div>

            <button type="button" data-add-to-cart class="absolute bottom-0 left-0 z-10 cursor-pointer rounded-base border border-primary bg-background px-4 py-2 text-primary opacity-0 transition hover:bg-primary hover:text-white focus-visible:opacity-100 group-hover:opacity-100 pointer-coarse:static pointer-coarse:mt-3 pointer-coarse:w-full pointer-coarse:opacity-100">
                Add to cart
            </button>
        </div>
    `;

    
    const find = (name) => card.querySelector(`[data-${name}]`);

    find("image").src = product.thumbnail;
    find("image").alt = product.title;

    detailsPage.searchParams.set("id", product.id);
    find("link").href = detailsPage.href;
    find("link").textContent = product.title;
    find("link").title = product.title;

    find("price").textContent = formatPrice(getFinalPrice(product));
    find("rating").textContent = product.rating.toFixed(1);

    
    find("add-to-cart").dataset.addToCart = product.id;

   
    if (discount > 0) {
        find("discount").textContent = `-${discount}%`;
        find("old-price").textContent = formatPrice(product.price);
    } else {
        find("discount").remove();
        find("old-price").remove();
    }

    return card;
}
