import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminAxios from "./adminAxios";

/* =======================
   THUNKS
======================= */

// Get profile
export const getProfileThunk = createAsyncThunk(
  "profile/get",
  async (_, { rejectWithValue }) => {
    try {
      const res = await adminAxios.get("/superadmin/profile");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Update profile
export const updateProfileThunk = createAsyncThunk(
  "profile/update",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await adminAxios.post(
        "/superadmin/profile/update",
        formData,
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

// Delete profile
export const deleteProfileThunk = createAsyncThunk(
  "profile/delete",
  async (_, { rejectWithValue }) => {
    try {
      const res = await adminAxios.delete("/superadmin/profile/destroy");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

/* =======================
   SLICE
======================= */

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(getProfileThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProfileThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getProfileThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.data = action.payload;
      })

      // DELETE
      .addCase(deleteProfileThunk.fulfilled, (state) => {
        state.data = null;
        localStorage.removeItem("token");
      });
  },
});

export default profileSlice.reducer;


