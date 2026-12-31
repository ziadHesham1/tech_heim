import { showToast } from "../components/toast.js";

const form = document.querySelector("#login-form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Logged in successfully");
});
