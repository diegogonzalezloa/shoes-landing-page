// Import Redux Dependency
import { createSlice } from "@reduxjs/toolkit";

// Initial State
const initialState = { value: false };

const modalWindowSlice = createSlice({
    name: "modalWindow",
    initialState,
    reducers: {
        toggleWindow: (state) => {
            state.value = !state.value;
        },
    },
});

export const { toggleWindow } = modalWindowSlice.actions;

export default modalWindowSlice.reducer;
