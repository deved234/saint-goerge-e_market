import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminAxios from "./adminAxios";

/* ========== Thunks ========== */


export const createProduct = createAsyncThunk(
  "adminProducts/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await adminAxios.post(
        "/superadmin/product/store",
        formData,
      );
      return res.data.product;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Create failed");
    }
  }
);


export const updateProduct = createAsyncThunk(
  "adminProducts/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      formData.append("_method", "PUT");

      const res = await adminAxios.post(
        `/superadmin/product/${id}/update`,
         formData
      );

      return res.data.product;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Update failed");
    }
  }
);


export const deleteProduct = createAsyncThunk(
  "adminProducts/delete",
  async (id, { rejectWithValue }) => {
    try {
      await adminAxios.delete(
        `/superadmin/product/${id}/destroy`
      );
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Delete failed");
    }
  }
);

/* ========== Slice ========== */

const adminProductsSlice = createSlice({
  name: "adminProducts",
  initialState: {
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    resetAdminState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProduct.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetAdminState } = adminProductsSlice.actions;
export default adminProductsSlice.reducer;
