import db from "./storage.service.js";


export function getCartCount() {

    return db.carts
        .filter(item => item.userId === "guest")
        .reduce((total, item) => total + item.quantity, 0);
}


export function addToCart(product) {

    const data = db.database;

    const item = data.carts.find(row =>
        row.userId === "guest" &&
        row.productId === product.id
    );

    const quantity = item ? item.quantity : 0;

    if (quantity >= product.stock) {
        return false;
    }

    if (item) {

        item.quantity++;

        localStorage.database = JSON.stringify(data);

    } else {

        db.addCart({
            userId: "guest",
            productId: product.id,
            quantity: 1
        });

    }

    return true;
}