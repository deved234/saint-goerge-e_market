import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchNavbarProducts = createAsyncThunk(
  "products/fetchAll",
  async () => {
    const res = await api.get("/navbar_products");
    return res.data.data; // array of products
  }
);

const initialState = {
  products: [],
  loading: false,
  error: null,

  selectedCategoryId: null,
  searchQuery: "",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategoryId = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNavbarProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNavbarProducts.fulfilled, (state, action) => {
        state.products = action.payload;
        state.loading = false;
      })
      .addCase(fetchNavbarProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSelectedCategory, setSearchQuery } =
  productsSlice.actions;

export default productsSlice.reducer;