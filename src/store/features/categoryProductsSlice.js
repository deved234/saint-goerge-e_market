import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchCategoryProducts = createAsyncThunk(
  "categoryProducts/fetchCategoryProducts",
  async (id) => {
    const response = await api.get(`/categories/${id}/products`);
    return response.data.data;
  }
);

const categoryProductsSlice = createSlice({
  name: "categoryProducts",
  initialState: {
    loading: false,
    category: null,
    products: [],
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload.category;
        state.products = action.payload.products;
      })
      .addCase(fetchCategoryProducts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default categoryProductsSlice.reducer;
