import {
  getProductById,
  getProducts,
  searchProducts,
} from "../services/products.service.js";
import { formatPrice, getFinalPrice } from "../utils/format.js";
import { createProductCard } from "../components/product-card.js";
import { addToCart } from "../services/cart.service.js";
import { showToast } from "../components/toast.js";
import { updateCartCount } from "./products.js";
updateCartCount();
const CapitalizeString = (str) => str.charAt(0).toUpperCase() + str.slice(1);
const getElementsByClassName = (doc, className) => {
  return doc.getElementsByClassName(className);
};
const getFirstElementByClassName = (doc, className) => {
  return getElementsByClassName(doc, className)[0];
};
const getElementsByTagName = (doc, tagName) => {
  return doc.getElementsByTagName(tagName);
};
const getFirstElementByTagName = (doc, tagName) => {
  return getElementsByTagName(doc, tagName)[0];
};
const getElementById = (id) => {
  return document.getElementById(id);
};
const DateFormatter = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const allProducts = await getProducts();

//getting product id from url and fetching product details
const productId = new URLSearchParams(window.location.search).get("id");
const product = allProducts.find((product) => product.id === Number(productId));
if (!product) {
  window.location.href = "/pages/404.html";
}

const productBrand = CapitalizeString(product.brand);
const productCategory = CapitalizeString(product.category);

// product overview section
const productOverview = getFirstElementByClassName(document, "overview");

// product images figure
const productImages = getFirstElementByClassName(
  productOverview,
  "product-images",
);
const bigImage = getFirstElementByClassName(productImages, "big-image");
const smallImagesContainer = getFirstElementByClassName(
  productImages,
  "small-image-container",
);

bigImage.src = product.images[0];
bigImage.alt = product.title;
for (let i = 0; i < product.images.length; i++) {
  let image = document.createElement("img");
  image.src = product.images[i];
  image.alt = product.title;
  image.classList.add(
    "small-image",
    "w-16",
    "h-16",
    "object-contain",
    "border-primary",
    "rounded",
    "cursor-pointer",
  );
  if (i === 0) {
    image.classList.add("border");
  }

  smallImagesContainer.appendChild(image);
}
const images = getElementsByClassName(document, "small-image");
for (let i = 0; i < images.length; i++) {
  images[i].addEventListener("click", () => {
    bigImage.src = `${images[i].src}`;
    images[(i + 1) % images.length].classList.remove("border");
    images[(i + 2) % images.length].classList.remove("border");
    images[i].classList.add("border");
  });
}

// product info article
const productInfo = getFirstElementByClassName(productOverview, "product-info");

// product-heading
const productTitle = getFirstElementByClassName(productInfo, "product-title");
const productRating = getFirstElementByClassName(productInfo, "product-rating");
productTitle.textContent = product.title;
productRating.innerHTML = `<span class="inline-flex items-center gap-1 bg-primary text-white text-xs px-2 py-1 rounded">
                <span class="text-lg leading-none">★</span>
                ${product.rating}
              </span>`;

// product-highlights
const productHighlights = getElementsByTagName(
  getFirstElementByClassName(productInfo, "product-highlights"),
  "span",
);
const highlightsArray = [
  `${product.availabilityStatus} ${product.stock > 0 ? "- " + product.stock + " left" : ""}`,
  product.warrantyInformation,
  product.shippingInformation,
];

for (let i = 0; i < productHighlights.length; i++) {
  productHighlights[i].textContent = highlightsArray[i];
}
// product-meta
const productMeta = getElementsByTagName(
  getFirstElementByClassName(productInfo, "product-meta"),
  "dd",
);
productMeta[0].textContent = productBrand;
productMeta[1].textContent = productCategory;

// purchase-card aside
const purchaseCard = getFirstElementByClassName(
  productOverview,
  "purchase-card",
);
const originalPrice = getFirstElementByClassName(
  purchaseCard,
  "original-price",
);
const currentPrice = getFirstElementByClassName(purchaseCard, "current-price");
const discountPercentage = getFirstElementByClassName(
  purchaseCard,
  "discount-percentage",
);

if (product.discountPercentage > 0) {
  currentPrice.innerText = `${formatPrice(getFinalPrice(product))}`;
  discountPercentage.innerHTML += `<span class="text-secondary text-sm p-0.5">-${product.discountPercentage}%</span>`;
  originalPrice.innerText = `Original price: ${formatPrice(product.price)}`;
} else {
  currentPrice.innerText = `${formatPrice(product.price)}`;
}
const buyNowButton = getFirstElementByClassName(purchaseCard, "checkout");

buyNowButton.addEventListener("click", () => {
  if (product.stock > 0) {
    window.location.href = `/pages/checkout.html?id=${product.id}`;
  } else {
    showToast("Product is out of stock!", "error");
  }
});

// navigating the product details page
const linksContainer = getElementById("sublinks");
const links = getElementsByTagName(linksContainer, "a");

const setActiveLink = (index) => {
  links[(index + 1) % links.length].className =
    "text-gray-600 pb-3 hover:text-blue-500";
  links[(index + 2) % links.length].className =
    "text-gray-600 pb-3 hover:text-blue-500";
  links[index].className = "text-blue-500 border-b-2 border-blue-500 pb-3";
};

for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", () => {
    setActiveLink(i);
  });
}
const sections = [...links].map((link) =>
  document.querySelector(link.getAttribute("href")),
);

window.addEventListener("scroll", () => {
  let currentIndex = 0;

  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= 150) {
      currentIndex = index;
    }
  });

  setActiveLink(currentIndex);
});

// product details section
const productDetails = getElementById("details");
const productDescription = getFirstElementByClassName(
  productDetails,
  "product-description",
);
productDescription.innerText = product.description;
const productSpecs = getElementsByTagName(productDetails, "dd");
const specsArray = [
  productBrand,
  productCategory,
  product.sku,
  product.weight,
  `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`,
  product.returnPolicy,
];
for (let i = 0; i < productSpecs.length; i++) {
  productSpecs[i].innerText = specsArray[i];
}

// similar products section
const similarProductsSection = getElementById("similar");
const similarProducts = allProducts
  .filter((p) => p.id !== product.id)
  .sort((a, b) => a.id - b.id)
  .sort((a, b) => b.rating - a.rating)
  .sort((a, b) =>
    a.brand === product.brand ? -1 : b.brand === product.brand ? 1 : 0,
  )
  .sort((a, b) =>
    a.category === product.category
      ? -1
      : b.category === product.category
        ? 1
        : 0,
  )
  .slice(0, 4);

for (const similarProduct of similarProducts) {
  const productCard = createProductCard(similarProduct);
  getElementsByTagName(productCard, "button")[0].classList.add("add-to-cart");
  similarProductsSection.appendChild(productCard);
}

// product reviews section
const reviewsContainer = getElementById("reviewList");
const addReviewItem = (review) => {
  const reviewItem = `<article class="rounded-lg border border-gray-100 bg-pale p-4">
            <div class="flex items-center gap-3">
              <p
                class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-sm"
              >
                ${review.reviewerName.charAt(0)}${review.reviewerName.split(" ")[1]?.charAt(0) ? review.reviewerName.split(" ")[1]?.charAt(0) : ""}
              </p>
              <div>
                <h3 class="text-sm font-semibold">${review.reviewerName}</h3>
                <p class="text-[10px] text-gray-400">${DateFormatter(review.date)}</p>
              </div>
              <span
                class="ml-auto rounded-md bg-navy px-2 py-1 text-xs bg-primary text-white"
                >★ ${review.rating}</span
              >
            </div>
            <p class="mt-3 text-sm text-gray-600">
              ${review.comment}
            </p>
          </article>`;
  return reviewItem;
};

for (const review of product.reviews) {
  const reviewItem = addReviewItem(review);
  reviewsContainer.innerHTML += reviewItem;
}

const reviewForm = getElementById("reviewForm");

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(reviewForm);
  console.log(formData);
  const newReview = {
    reviewerName: "You",
    date: new Date().toISOString(),
    rating: Number(formData.get("rating")),
    comment: formData.get("comment"),
  };

  reviewsContainer.insertAdjacentHTML("afterbegin", addReviewItem(newReview));

  reviewForm.reset();
  selectedRating = 0;
  updateStars(selectedRating);
});

const starsContainer = getElementById("starsContainer");
const stars = getElementsByTagName(starsContainer, "label");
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
  stars[i].addEventListener("mouseenter", () => {
    updateStars(i + 1);
  });
}

starsContainer.addEventListener("mouseleave", () => {
  updateStars(selectedRating);
});

// handling cart buttons

const addToCartButtons = getElementsByClassName(document, "add-to-cart");
for (const button of addToCartButtons) {
  button.addEventListener("click", () => {
    if (addToCart(product)) {
      showToast("Product added to cart successfully!", "success");
      updateCartCount();
    } else {
      showToast("Product is out of stock!", "error");
    }
  });
}
