import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userName: "Tolik",
    products: [
        { name: "Apple", price: 50},
        { name: "Banana", price: 100 },
    ],
};

const shopSlice = createSlice({
    name: "shop",
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.products.push(action.payload);
        },
        renameUser: (state, action) => {
            state.userName = action.payload;
        },
    },
});

export const {addProduct, renameUser} = shopSlice.actions;
export default shopSlice.reducer;