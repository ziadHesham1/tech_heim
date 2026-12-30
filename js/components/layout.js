const root = new URL("../../", import.meta.url);

const pageScript = document.querySelector("script[data-page]")?.dataset.page;


// Load HTML components
async function loadComponent(name) {

    const container = document.getElementById(name);

    if (!container) return null;

    const url = new URL(
        "components/" + name + ".html",
        root
    );

    const response = await fetch(url, {
        cache: "no-store"
    });

    if (!response.ok) {

        throw new Error(response.status + " " + response.url);
    }

    container.innerHTML = await response.text();

    return container;
}


// Navbar
function setupNavbar(navbar) {

    if (!navbar) return;


    // Navigation links
    const current = location.pathname.replace(/\/$/, "/index.html");

    navbar.querySelectorAll("a[href]").forEach(link => {

        link.href = new URL(
            link.getAttribute("href"),
            root
        ).href;

        if (link.closest("nav") && link.pathname === current) {

            link.setAttribute("aria-current", "page");
        }
    });


    // Header actions
    let actions = navbar.querySelector("header .ml-auto");

    if (!actions) {

        actions = document.createElement("div");

        actions.className = "ml-auto flex items-center gap-4";

        const wrapper = navbar.querySelector("header .wrapper") || navbar;

        wrapper.append(actions);
    }


    // Theme button
    const theme = navbar.querySelector("[data-theme-toggle]")
        || document.createElement("button");

    theme.type = "button";

    theme.setAttribute("data-theme-toggle", "");

    theme.setAttribute("aria-label", "Toggle color theme");

    actions.replaceChildren(theme);


    // Sign In and Cart
    actions.insertAdjacentHTML("beforeend", `

        <!-- Sign In -->
        <a href="${new URL("pages/login.html", root).href}"
            aria-label="Sign In"
            class="flex items-center gap-2 rounded-base px-2 py-2
            transition-colors duration-200
            hover:bg-primary/10 hover:text-primary">

            <svg class="size-6"
                viewBox="0 0 24 24"
                aria-hidden="true">

                <circle cx="12" cy="7" r="4"/>

                <path d="M4 21a8 8 0 0 1 16 0"/>

            </svg>

            <span class="hidden lg:inline">
                Sign In
            </span>

        </a>


        <!-- Cart -->
        <div class="flex shrink-0 items-center gap-1"
            aria-label="Cart">

            <svg class="size-6"
                viewBox="0 0 24 24"
                aria-hidden="true">

                <path d="M2 8h20l-3 13H5zM7 8l3-6m7 6-3-6M10 12v5m4-5v5"/>

            </svg>

            <span class="hidden lg:inline">
                Cart
            </span>

            <span
                id="cart-count"
                aria-live="polite"
                class="rounded-full bg-primary px-2 py-1
                text-xs text-white">

                0

            </span>

        </div>

    `);
}


// Load navbar and footer
await Promise.all([

    loadComponent("navbar").then(setupNavbar),

    loadComponent("footer").catch(console.error)

]);


// Load page JavaScript
if (pageScript) {

    const page = await import(new URL(pageScript, root).href);

    await page.init?.();
}