// productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../config/apiConfig";

// Create async thunks
export const findProducts = createAsyncThunk(
  "products/findProducts",
  async (reqData, { rejectWithValue }) => {
    const {
      colors,
      sizes,
      minPrice,
      maxPrice,
      minDiscount,
      category,
      stock,
      sort,
      pageNumber,
      pageSize,
    } = reqData;

    try {
      const { data } = await api.get(
        `/api/products?color=${colors}&size=${sizes}&minPrice=${minPrice}&maxPrice=${maxPrice}&minDiscount=${minDiscount}&category=${category}&stock=${stock}&sort=${sort}&pageNumber=${pageNumber}&pageSize=${pageSize}`
      );
      console.log("product data: ", data);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const findProductById = createAsyncThunk(
  "products/findProductById", //arbitary name//Use 'sliceName/actionName' format (e.g., 'cart/getCart').
  async ({ productId }, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/api/products/id/${productId}`);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Create slice
const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    product: null,
    loading: false,
    error: null,
  },
  reducers: {
    // You can add any additional reducers here if needed
  },
  extraReducers: (builder) => {
    builder
      // Handle findProducts
      .addCase(findProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(findProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(findProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Handle findProductById
      .addCase(findProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(findProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(findProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
