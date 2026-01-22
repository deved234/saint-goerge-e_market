import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/categories");
      return response.data.categories;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch categories"
      );
    }
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;

        state.categories = action.payload.map((c) => ({
          id: c.id,
          slug: c.name_en?.replace(/\s+/g, "-").toLowerCase(),
          name: { en: c.name_en, ar: c.name_ar },
          description: { en: c.description_en, ar: c.description_ar },
         image: c.image
  ? `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "")}/${c.image.replace(/^\//, "")}`
  : null,

        }));
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default categoriesSlice.reducer;




