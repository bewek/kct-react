import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// export const fetchProducts = createAsyncThunk("products", async () => {
//   const data = await fetch("https://dummyjson.com/products");
//   let response = await data.json();
//   return response.products;
// });

export const fetchProducts = createAsyncThunk("products", async () => {
  const res = await axios.get("https://dummyjson.com/products");
  return res.data.products;
});

const initialState = {
  items: [],
  status: undefined,
};

const productsSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      ((state.items = action.payload), (state.status = "Succeed"));
    });
  },
});

export default productsSlice.reducer;
