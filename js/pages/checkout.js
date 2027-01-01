import {
  getProductById,
  getProducts,
  searchProducts,
} from "../services/products.service.js";

const allProducts = await getProducts();

const productId = new URLSearchParams(window.location.search).get("id");
const product = allProducts.find((product) => product.id === Number(productId));
if (!product) {
  window.location.href = "/pages/404.html";
}

document.getElementsByTagName("h2")[0].innerHTML += ` ${product.title}`;
