// authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../config/apiConfig"; // API_BASE_URL not needed if `api` is pre-configured

// Thunks
export const register = createAsyncThunk(
  "auth/register", //arbitary name//Use 'sliceName/actionName' format (e.g., 'cart/getCart').
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/auth/signup`, userData); // Destructure `data`
      if (data.jwt) localStorage.setItem("jwt", data.jwt);
      return data; // Return `data` directly
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/auth/signin`, userData); // Destructure `data`
      if (data.jwt) localStorage.setItem("jwt", data.jwt);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getUser = createAsyncThunk(
  "auth/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/api/profile`); // Destructure `data`
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoading: false,
    error: null,
    jwt: localStorage.getItem("jwt") || null,
    isAuthenticated: !!localStorage.getItem("jwt"), // Simplified boolean check
  },
  reducers: {
    logout: (state) => {
      localStorage.clear();
      state.user = null;
      state.jwt = null;
      state.isAuthenticated = false;
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    // Shared pending/rejected logic (optional)
    const handlePending = (state) => {
      state.isLoading = true;
      state.error = null;
    };
    const handleRejected = (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    };

    builder
      // Register
      .addCase(register.pending, handlePending)
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt;
        state.user = action.payload.user; // Assuming payload contains `user`
        state.isAuthenticated = true;
      })
      .addCase(register.rejected, handleRejected)

      // Login
      .addCase(login.pending, handlePending)
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jwt = action.payload.jwt;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, handleRejected)

      // Get User
      .addCase(getUser.pending, handlePending)
      .addCase(getUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getUser.rejected, handleRejected);
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
