import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addHero, updateHero, deleteHero } from "./api/hero.api";
export const addHeroThunk = createAsyncThunk(
  "adminHero/add",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await addHero(formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);
export const updateHeroThunk = createAsyncThunk(
  "adminHero/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await updateHero(id, formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);
export const deleteHeroThunk = createAsyncThunk(
  "adminHero/delete",
  async (id, { rejectWithValue }) => {
    try {
      await deleteHero(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);
const heroAdminSlice = createSlice({
  name: "heroAdmin",
  initialState: { loading: false, error: null },
  reducers: {},
});
export default heroAdminSlice.reducer;
