import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./axios"; 

// Async Thunk
export const fetchAdvertisement = createAsyncThunk(
  "advertisement/fetchAdvertisement",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/advertisement"); 
      return response.data.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const advertisementSlice = createSlice({
  name: "advertisement",
  initialState: {
    ads: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdvertisement.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAdvertisement.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.ads = action.payload;
      })
      .addCase(fetchAdvertisement.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default advertisementSlice.reducer;

