import { getProductById } from "../services/products.service.js";

const product = await getProductById(78);
console.log(product);

let bigImage = document.getElementsByClassName("big-img")[0];
let smallImagesContainer = document.getElementsByClassName(
  "small-img-container",
)[0];

bigImage.src = product.images[0];
bigImage.alt = product.title;
for (let i = 0; i < product.images.length; i++) {
  let image = document.createElement("img");
  image.src = product.images[i];
  image.alt = product.title;
  image.classList.add(
    "small-img",
    "w-16",
    "h-16",
    "object-contain",
    "rounded",
    "cursor-pointer",
  );
  if (i === 0) {
    image.classList.add("border");
  }
  console.log(image);

  smallImagesContainer.appendChild(image);
}
// images[0].src = product.images[0];
// images[1].src = product.images[1];
// images[2].src = product.images[2];
let images = document.getElementsByClassName("small-img");
for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", () => {
    bigImage.src = `${images[i].src}`;
    images[(i + 1) % images.length].classList.remove("border");
    images[(i + 2) % images.length].classList.remove("border");
    images[i].classList.add("border");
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

let starsContainer = document.getElementById("starsContainer");
let stars = starsContainer.getElementsByTagName("label");
let selectedRating = 0;

const updateStars = (selectedRating) => {
  for (let j = 0; j < stars.length; j++) {
    stars[j].textContent = j < selectedRating ? "★" : "☆";
  }
};

for (let i = 0; i < stars.length; i++) {
  stars[i].addEventListener("click", () => {
    selectedRating = i + 1;
    updateStars(selectedRating);
  });
  stars[i].addEventListener("mouseover", () => {
    updateStars(i + 1);
  });
}

starsContainer.addEventListener("mouseleave", () => {
  updateStars(selectedRating);
});
