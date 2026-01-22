import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchNavbarCategories = createAsyncThunk(
  "navbarCategories/fetch",
  async () => {
    const res = await api.get("/navbar_categories");
    return res.data.data;
  }
);

const navbarCategoriesSlice = createSlice({
  name: "navbarCategories",
  initialState: {
    categories: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNavbarCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNavbarCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      });
  },
});

export default navbarCategoriesSlice.reducer;
