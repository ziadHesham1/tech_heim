const root = document.documentElement;
let theme = localStorage.getItem("techHeimTheme") || "light";

function applyTheme() {
    root.dataset.theme = theme;

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
        button.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    });
}

applyTheme();

document.addEventListener("click", function (event) {
    if (event.target.closest("[data-theme-toggle]")) {
        theme = theme === "dark" ? "light" : "dark";

        applyTheme();
        localStorage.setItem("techHeimTheme", theme);
    }
});