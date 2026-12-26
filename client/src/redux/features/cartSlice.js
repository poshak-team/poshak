import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  wishlists: [],
  totalPrice: 0,
};

export const cartSlice = createSlice({
  name: "cart-storage",
  initialState,
  reducers: {
    //add to cart
    addToCart: (state, action) => {
      const existingProduct = state.products.find(
        (product) => product.id === action.payload.id,
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.products.push({ ...action.payload, quantity: 1 });
      }

      state.totalPrice += Number(action.payload.price);
    },
    // Toggle wishlist (Add or Remove)
    toggleWishlist: (state, action) => {
      const existingProduct = state.wishlists.find(
        (product) => product.id === action.payload.id,
      );

      if (existingProduct) {
        state.wishlists = state.wishlists.filter(
          (product) => product.id !== action.payload.id,
        );
      } else {
        state.wishlists.push(action.payload);
      }
    },

    removeFromCart: (state, action) => {
      const existingProduct = state.products.find(
        (product) => product._id == action.payload,
      );

      if (existingProduct) {
        state.totalPrice =
          state.totalPrice - existingProduct.price * existingProduct.quantity;
        state.products = state.products.filter(
          (product) => product._id != action.payload,
        );
      }
    },

    increaseQunatity: (state, action) => {
      const existingProduct = state.products.find(
        (product) => product._id == action.payload,
      );
      if (existingProduct && existingProduct.quantity < 10) {
        existingProduct.quantity += 1;
        state.totalPrice += existingProduct.price;
      }
    },

    decreaseQunatity: (state, action) => {
      const existingProduct = state.products.find(
        (product) => product._id == action.payload,
      );
      if (existingProduct && existingProduct.quantity > 1) {
        existingProduct.quantity -= 1;
        state.totalPrice -= existingProduct.price;
      }
    },

    clearCart: (state, action) => {
      state.products = [];
      state.totalPrice = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQunatity,
  decreaseQunatity,
  clearCart,
  toggleWishlist,
} = cartSlice.actions;

export default cartSlice.reducer;
