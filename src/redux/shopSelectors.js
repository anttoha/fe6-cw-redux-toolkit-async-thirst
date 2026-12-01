import { createSelector } from "@reduxjs/toolkit";

const selectProducts = (state) => state.shop.products;

const selectTotalPrice = createSelector(
    [selectProducts, selectUser],
    (products) => {
        console.log("Calculating...");
        return products.reduce((sum, product) => sum + product.price, 0); // 150
    },
);