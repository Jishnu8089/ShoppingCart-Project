import { createSelector } from "@reduxjs/toolkit";

const selectProducts = (state) => state.products.products;

const selectFilters = (state) => ({
  search: state.products.search,
  category: state.products.category,
  priceRange: state.products.priceRange,
  sortBy: state.products.sortBy,
  featuredOnly: state.products.featuredOnly,
});

export const selectFilteredProducts = createSelector(
  [selectProducts, selectFilters],
  (products, filters) => {
    let filtered = [...products];

    if (filters.search) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category !== "All") {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    filtered = filtered.filter(
      (product) => product.price <= filters.priceRange
    );

    if (filters.featuredOnly) {
      filtered = filtered.filter((product) => product.featured);
    }

    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        break;
    }

    return filtered;
  }
);