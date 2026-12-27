// Switch between light and dark mode and save the user's preference
(function () {
    const root = document.documentElement;
    const storageKey = "techHeimTheme";

    function applyTheme(theme) {
        root.dataset.theme = theme;

        document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
            button.textContent = theme === "dark"
                ? "Light Mode"
                : "Dark Mode";
        });
    }

    let theme = "light";

    try {
        if (localStorage.getItem(storageKey) === "dark") {
            theme = "dark";
        }
    } catch {
        // Use light mode if storage is unavailable.
    }

    applyTheme(theme);

    document.addEventListener("click", function (event) {
        const button = event.target.closest("[data-theme-toggle]");

        if (!button) {
            return;
        }

        theme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(theme);

        try {
            localStorage.setItem(storageKey, theme);
        } catch {
            // Theme still works for the current page.
        }
    });
})();