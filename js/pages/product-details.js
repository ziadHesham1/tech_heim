import { getProductById } from "../services/products.service.js";

const product = await getProductById(78);
console.log(product);

var bigImage = document.getElementsByClassName("big-img")[0];
var images = document.getElementsByClassName("small-img");

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", () => {
    bigImage.src = `${images[i].src}`;
    images[(i + 1) % images.length].classList.remove("border", "border-brand");
    images[(i + 2) % images.length].classList.remove("border", "border-brand");
    images[i].classList.add("border", "border-brand");
  });
}
