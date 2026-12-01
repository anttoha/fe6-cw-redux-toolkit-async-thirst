import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    shop: shopReducer,
});

export default store;