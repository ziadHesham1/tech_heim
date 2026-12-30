import { request } from "./api.service.js";

async function getProducts() {
  const responses = await Promise.all([
    request("products/category/laptops"),
    request("products/category/smartphones"),
    request("products/category/tablets"),
    request("products/category/mobile-accessories"),
  ]);

  const list = responses.flatMap((response) => response.products);

  //   console.log({ list });
  return list;
}
async function getProductById(id) {
  const response = await request(`products/${id}`);
  //   console.log({ response });
  return response;
}

function searchProducts(products, query) {
    const normalizedQuery = query.trim().toLowerCase();

    const result = products.filter(product =>
        product.title.toLowerCase().includes(normalizedQuery)
    );
    console.log({result});
    return result;
}
// multi select
function filterByValues(products, property, values) {
}
// filter by toggle
// filter by range

function sortProducts(products, sortBy) { }


// const products = await getProducts()
// await getProductById(1)
//  searchProducts(products, 'iphone')
//  filterProducts(products, 'iphone')

const products = await getProducts();
await getProductById(1);
searchProducts(products, "iphone");
// filterProducts(products, "iphone");

// filterByValues(products, "brand", ["Apple", "Samsung"]);
// filterByValues(products, "category", ["laptops"]);

export {
  getProducts,
  getProductById,
  searchProducts,
  filterByValues,
  sortProducts,
};
