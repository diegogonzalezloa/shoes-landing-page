// Import Redux Dependency
import { createSlice } from "@reduxjs/toolkit";

// Initial State
const initialState = {
    value: "",
};

const searchTextSlice = createSlice({
    name: "searchText",
    initialState,
    reducers: {
        handleSearchTextOnChange: (state, action) => {
            state.value = action.payload;
        },
    },
});

export const { handleSearchTextOnChange } = searchTextSlice.actions;

export default searchTextSlice.reducer;
