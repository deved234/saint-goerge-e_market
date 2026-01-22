import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminAxios from "./adminAxios";


/* =========================
   CREATE
========================= */
export const createContact = createAsyncThunk(
  "adminContact/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await adminAxios.post(
        "/superadmin/contactus/store",
        formData
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Create failed"
      );
    }
  }
);

/* =========================
   UPDATE
========================= */
export const updateContact = createAsyncThunk(
  "adminContact/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      formData.append("_method", "PUT");

      const res = await adminAxios.post(
        `/superadmin/contactus/${id}/update`,
        formData
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Update failed"
      );
    }
  }
);

const adminContactSlice = createSlice({
  name: "adminContact",
  initialState: {
    data: null,        
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetContactState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
  
      /* CREATE */
      .addCase(createContact.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(createContact.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* UPDATE */
      .addCase(updateContact.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(updateContact.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetContactState } = adminContactSlice.actions;
export default adminContactSlice.reducer;
