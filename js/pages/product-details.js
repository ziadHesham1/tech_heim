import { getProductById } from "../services/products.service.js";

const product = await getProductById(78);
console.log(product);

let bigImage = document.getElementsByClassName("big-img")[0];
let images = document.getElementsByClassName("small-img");

for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", () => {
    bigImage.src = `${images[i].src}`;
    images[(i + 1) % images.length].classList.remove("border", "border-brand");
    images[(i + 2) % images.length].classList.remove("border", "border-brand");
    images[i].classList.add("border", "border-brand");
  });
}

let linksContainer = document.getElementById("sublinks");

let links = linksContainer.getElementsByTagName("a");

for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", () => {
    links[(i + 1) % links.length].className =
      "text-gray-600 pb-3 hover:text-blue-500";
    links[(i + 2) % links.length].className =
      "text-gray-600 pb-3 hover:text-blue-500";
    links[i].className = "text-blue-500 border-b-2 border-blue-500 pb-3";
  });
}
