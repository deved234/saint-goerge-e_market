import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios"; 

export const fetchContact = createAsyncThunk(
  "contact/fetchContact",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/contactus");
      return res.data.contact;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContact.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default contactSlice.reducer;
