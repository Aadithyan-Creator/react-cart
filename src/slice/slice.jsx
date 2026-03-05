import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllProducts } from "../api/api.jsx"

const initialCartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.cart.push(action.payload);
      }
    },
    removeItem: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload.id);
    },
    updateQuantity: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity = action.payload.quantity;
      } else {
        state.cart.push({ id: action.payload.id, quantity: action.payload.quantity });
      }
    },
    emptyCart: (state) => {
      state.cart = [];
    },
  },
});

const initialProductState = {
  products: [],
  loading: false,
  error: null,
  selectedProductId: null,
};

export const FetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  return await fetchAllProducts();
});

const productSlice = createSlice({
  name: "product",
  initialState: initialProductState,
  reducers: {
    setSelectedProductId: (state, action) => {
      state.selectedProductId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(FetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(FetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(FetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Cannot fetch products";
      });
  },
});

export const { addItem, removeItem, updateQuantity, emptyCart } = cartSlice.actions;
export const { setSelectedProductId } = productSlice.actions;
export const cartReducer = cartSlice.reducer;
export const productReducer = productSlice.reducer;