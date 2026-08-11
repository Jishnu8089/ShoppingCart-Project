import { createSlice } from "@reduxjs/toolkit";



import {loadWishlist} from '../../utils/wishlistStorage'

const initialState = {
  wishlistItems: loadWishlist(),
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    addToWishlist(state, action) {
      const exists = state.wishlistItems.find(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.wishlistItems.push(action.payload);
      }
    },

    removeFromWishlist(state, action) {
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item.id !== action.payload
      );
    },

    clearWishlist(state) {
      state.wishlistItems = [];
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;

// store.subscribe(() => {
//   saveWishlist(
//     store.getState().wishlist.wishlistItems
//   );
// });