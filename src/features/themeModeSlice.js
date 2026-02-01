// Import Redux Dependency
import { createSlice } from "@reduxjs/toolkit";

// Initial State
const initialState = {
    value: false,
};

const themeModeSlice = createSlice({
    name: "themeMode",
    initialState,
    reducers: {
        toggleMode: (state) => {
            state.value = !state.value;
        },
    },
});

export const { toggleMode } = themeModeSlice.actions;

export default themeModeSlice.reducer;
