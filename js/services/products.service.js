import { request } from "./api.service.js";
import { getFinalPrice } from "../utils/format.js";

export const categories = {
    smartphones: "Smartphones",
    laptops: "Laptops",
    tablets: "Tablets",
    "mobile-accessories": "Mobile Accessories"
};

// Get all products
export async function getProducts() {

    const responses = await Promise.all(

        Object.keys(categories).map(key =>
            request(`products/category/${key}?limit=0`)
        )

    );

    return responses
        .flatMap(response => response.products)
        .sort((a, b) =>
            Number(b.category === "laptops") -
            Number(a.category === "laptops")
        );
}

// Get one product
export function getProductById(id) {

    return request(`products/${id}`);
}

// Search products
export function searchProducts(products, query) {

    const words = query
        .toLowerCase()
        .trim()
        .split(/\s+/);

    return products.filter(product => {

        const text = [
            product.title,
            product.brand,
            categories[product.category]
        ].join(" ").toLowerCase();

        return words.every(word => text.includes(word));
    });
}

// Filter by category or brand
export function filterByValues(products, property, values) {

    if (!values.length) {
        return products;
    }

    return products.filter(product =>
        values.includes(product[property])
    );
}

// Sort products
export function sortProducts(products, sortBy) {

    const compare = {

        low: (a, b) =>
            getFinalPrice(a) - getFinalPrice(b),

        high: (a, b) =>
            getFinalPrice(b) - getFinalPrice(a),

        rating: (a, b) =>
            b.rating - a.rating,

        discount: (a, b) =>
            b.discountPercentage - a.discountPercentage
    };

    return compare[sortBy]
        ? [...products].sort(compare[sortBy])
        : products;
}
/*
const products = await getProducts()
await getProductById(1)
 searchProducts(products, 'iphone')
 filterProducts(products, 'iphone')


filterByValues(products, "brand", ["Apple", "Samsung"]);
filterByValues(products, "category", ["laptops"]);*/

