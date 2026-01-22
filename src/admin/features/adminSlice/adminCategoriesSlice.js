import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminAxios from "./adminAxios";

/* =========================
   ADD CATEGORY
========================= */
export const storeCategory = createAsyncThunk(
  "adminCategories/store",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await adminAxios.post(
        "/superadmin/category/store",
        formData
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

/* =========================
   UPDATE CATEGORY
========================= */
export const updateCategory = createAsyncThunk(
  "adminCategories/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      formData.append("_method", "PUT");

      const res = await adminAxios.post(
        `/superadmin/category/${id}/update`,
        formData
      );

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

/* =========================
   DELETE CATEGORY
========================= */
export const deleteCategory = createAsyncThunk(
  "adminCategories/delete",
  async (id, { rejectWithValue }) => {
    try {
      await adminAxios.delete(
        `/superadmin/category/${id}/destroy`
      );
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

const adminCategoriesSlice = createSlice({
  name: "adminCategories",
  initialState: {
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(storeCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(storeCategory.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(storeCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCategory.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(deleteCategory.fulfilled, (state) => {
        state.loading = false;
      });
  },
});

export default adminCategoriesSlice.reducer;
