import { configureStore } from "@reduxjs/toolkit";
import { cartReducer, productReducer } from "../slice/slice.jsx";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    product: productReducer
  }
});