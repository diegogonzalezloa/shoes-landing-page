// Import Redux Dependencies
import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
    cartItems: [], // { createdAt, id, brand, name, image, price, quantity }
    totalAmount: 0,
    shipping: 20,
};

// Function to check if the current action exists
const isExisting = (state, id) =>
    state.cartItems.find((item) => item.id === id);

// Function to recalculate totals
const calculateTotals = (state) => {
    state.totalAmount = state.cartItems.reduce(
        (acc, curr) => acc + curr.quantity * curr.price,
        0,
    );

    state.shipping = state.totalAmount < 100 ? 20 : 0;
};

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            // Check if the item already exists in cart
            const existingItem = isExisting(state, product.id);

            if (!existingItem) {
                state.cartItems.push({ ...product, quantity: 1 });
            } else {
                state.cartItems = state.cartItems.filter(
                    (item) => item.id !== existingItem.id,
                );
            }

            calculateTotals(state);
        },

        removeFromCart: (state, action) => {
            // Check if the item already exists in cart
            const item = isExisting(state, action.payload);

            if (item) {
                state.cartItems = state.cartItems.filter(
                    (cartItem) => cartItem.id !== item.id,
                );
            }

            calculateTotals(state);
        },

        increaseQuantity: (state, action) => {
            // Check if the item already exists in cart
            const item = isExisting(state, action.payload);

            if (item) {
                item.quantity += 1;
                calculateTotals(state);
            }
        },

        decreaseQuantity: (state, action) => {
            // Check if the item already exists in cart
            const item = isExisting(state, action.payload);

            if (item && item.quantity > 1) {
                item.quantity -= 1;
                calculateTotals(state);
            }
        },

        clearCart: (state) => {
            state.cartItems = [];
            state.totalAmount = 0;
            state.shipping = 20;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
