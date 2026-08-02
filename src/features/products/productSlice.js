import { createSlice } from "@reduxjs/toolkit"
import { products } from "../../data/products"

const initialState = {
  products,
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productSlice.reducer;