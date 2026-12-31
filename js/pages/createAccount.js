import { showToast } from "../components/toast.js";

const form = document.querySelector("#create-account-form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Account created successfully");
});
