import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchProduct = createAsyncThunk(
  "productDetails/fetchProduct",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/products/${id}`);

      return {
        productId: id,
        data: response.data.product,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch product"
      );
    }
  }
);

const productDetailsSlice = createSlice({
  name: "productDetails",
  initialState: {
    products: {}, // { [id]: { data, lastFetched } }
    loading: {},  // { [id]: boolean }
    error: {},    // { [id]: error }
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state, action) => {
        const id = action.meta.arg;
        state.loading[id] = true;
        state.error[id] = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        const { productId, data } = action.payload;

        state.loading[productId] = false;
        state.products[productId] = {
          data,
          lastFetched: Date.now(),
        };

        localStorage.setItem(
          `product-${productId}`,
          JSON.stringify(state.products[productId])
        );
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        const id = action.meta.arg;
        state.loading[id] = false;
        state.error[id] = action.payload || action.error.message;
      });
  },
});

export default productDetailsSlice.reducer;
