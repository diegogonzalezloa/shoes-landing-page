// Import Redux dependencies
import { configureStore } from "@reduxjs/toolkit";

// Import Util
import { loadState } from "./utils/loadState";

// Import Reducer
import cartReducer from "./features/cartSlice";
import modalWindowReducer from "./features/modalWindowSlice";
import themeModeReducer from "./features/themeModeSlice";
import searchTextReducer from "./features/searchTextSlice";

// Load the Specific States from LocalStorage
const persistedCart = loadState("user_cart");
const persistedThemeMode = loadState("user_themeMode");

// configureStore API to accept a reducer function
export const store = configureStore({
    reducer: {
        cart: cartReducer,
        modalWindow: modalWindowReducer,
        themeMode: themeModeReducer,
        searchText: searchTextReducer,
    },

    // This "rehydrates" the store with saved data on page load
    preloadedState: {
        cart: {
            cartItems: persistedCart?.cartItems || [],
            totalAmount: persistedCart?.totalAmount || 0,
            shipping: persistedCart?.shipping ?? 20,
        },
        themeMode: {
            value: Boolean(persistedThemeMode?.value),
        },
    },
});
