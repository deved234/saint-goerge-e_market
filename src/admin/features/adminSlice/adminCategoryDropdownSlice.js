 import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminAxios from "./adminAxios";

/* =========================
   FETCH CATEGORIES (ADMIN DROPDOWN)
========================= */
export const fetchAdminCategories = createAsyncThunk(
  "adminCategoryDropdown/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await adminAxios.get("/categories");
      return res.data.categories; 
    } catch (err) {
      return rejectWithValue(
        err.response?.data || "Failed to fetch categories"
      );
    }
  }
);

const adminCategoryDropdownSlice = createSlice({
  name: "adminCategoryDropdown",
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearAdminCategories: (state) => {
      state.categories = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAdminCategories.fulfilled, (state, action) => {
        state.loading = false;

       
        state.categories = action.payload.map((c) => ({
          id: c.id,
          name_en: c.name_en,
          name_ar: c.name_ar,
        }));
      })

      .addCase(fetchAdminCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminCategories } =
  adminCategoryDropdownSlice.actions;

export default adminCategoryDropdownSlice.reducer;
