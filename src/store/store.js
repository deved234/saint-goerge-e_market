import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../admin/features/adminSlice/authSlice";
import navbarCategories from "./features/navbarCategoriesSlice";
import productsReducer from "./features/navbarProductsSlice";
import advertisementReducer from "./features/advertisementSlice";
import categoriesReducer from "./features/categoriesSlice";
import categoryProductsReducer from "./features/categoryProductsSlice";
import productDetailsReducer from "./features/productDetailsSlice";
import contactReducer from "./features/contactSlice";
import heroAdminSliceReducer from "../admin/features/adminSlice/heroAdminSlice";
import adminCategoriesReducer from "../admin/features/adminSlice/adminCategoriesSlice";
import adminCategoryDropdownReducer from "../admin/features/adminSlice/adminCategoryDropdownSlice";
import adminProductsSliceReducer from "../admin/features/adminSlice/adminProductsSlice";
import adminContactReducer from "../admin/features/adminSlice/adminContactSlice";
import profileReducer from "../admin/features/adminSlice/profileSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    navbarCategories,
    advertisement: advertisementReducer,
    heroAdminSlice: heroAdminSliceReducer,
    categories: categoriesReducer,
    adminCategories: adminCategoriesReducer,
    adminCategoryDropdown: adminCategoryDropdownReducer,
    categoryProducts: categoryProductsReducer,
    productDetails: productDetailsReducer,
    products: productsReducer,
    contact: contactReducer,
    adminProducts: adminProductsSliceReducer,
    adminContact: adminContactReducer,
    profile: profileReducer,
  },
});
