import { createSelector } from "@reduxjs/toolkit";

// Base selector
const selectProductsState = (state) => state.products;

// All Products
export const selectAllProducts = createSelector(
  [selectProductsState],
  (productsState) => productsState.products
);

// Best Sellers
export const selectBestSellers = createSelector(
  [selectAllProducts],
  (products) => products.filter((p) => p.best_seller === true)
);

// Offers
export const selectOffers = createSelector(
  [selectAllProducts],
  (products) => products.filter((p) => Number(p.discount_percentage) > 0)
);

// Suggested Products
export const selectSuggestedProducts = createSelector(
  [selectAllProducts],
  (products) => products.filter((p) => p.suggested_products === true)
);

// Filtered Products 
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectProductsState],
  (products, productsState) => {
    const { selectedCategoryId, searchQuery } = productsState;

    return products.filter((product) => {
      const matchCategory =
        !selectedCategoryId || product.category_id === selectedCategoryId;

      const matchSearch =
        product.name_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.name_ar.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchSearch;
    });
  }
);
