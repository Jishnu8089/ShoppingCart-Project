import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts,fetchProductById } from "./productThunk";

const initialState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,

  search: "",
  category: "All",
  priceRange: 10000,
  sortBy: "",
  featuredOnly: false,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
  clearSelectedProduct(state) {
    state.selectedProduct = null;
  },setSearch(state, action) {
    state.search = action.payload;
  },

  setCategory(state, action) {
    state.category = action.payload;
  },

  setPriceRange(state, action) {
    state.priceRange = Number(action.payload);
  },

  setSortBy(state, action) {
    state.sortBy = action.payload;
  },

  setFeaturedOnly(state, action) {
    state.featuredOnly = action.payload;
  },

  resetFilters(state) {
    state.search = "";
    state.category = "All";
    state.priceRange = 10000;
    state.sortBy = "";
    state.featuredOnly = false;
  },

  clearSelectedProduct(state) {
    state.selectedProduct = null;
  },
},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })

      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });;
  },
});

export const {
  setSearch,
  setCategory,
  setPriceRange,
  setSortBy,
  setFeaturedOnly,
  resetFilters,
  clearSelectedProduct,
} = productSlice.actions;

export default productSlice.reducer;