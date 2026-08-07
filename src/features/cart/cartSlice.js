import { createSlice } from "@reduxjs/toolkit";
import { loadCart } from "../../utils/cartStorage";


const calculateTotals = (state) => {
  state.totalQuantity = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )
  
  state.totalPrice = state.cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
}

const savedCart = loadCart();

const initialState =
  savedCart || {
    cartItems: [],
    totalQuantity: 0,
    totalPrice: 0,
  };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
  
    addToCart: (state, action) => {
      const product = action.payload

      const existingItem = state.cartItems.find(
        (item) => item.id === product.id
      )

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        })
      }

      calculateTotals(state)
    },


    removeFromCart: (state, action) => {
      const id = action.payload

      state.cartItems = state.cartItems.filter(
        (item) => item.id !== id
      )

      calculateTotals(state)
    },

    increaseQuantity: (state, action) => {
      const id = action.payload

      const item = state.cartItems.find(
        (item) => item.id === id
      )

      if (item) {
        item.quantity += 1
      }

      calculateTotals(state)
    },

   
    decreaseQuantity: (state, action) => {
      const id = action.payload

      const item = state.cartItems.find(
        (item) => item.id === id
      )

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1
        } else {
          state.cartItems = state.cartItems.filter(
            (cartItem) => cartItem.id !== id
          );
        }
      }

      calculateTotals(state);
    },

    
    clearCart: (state) => {
      state.cartItems = []
      state.totalQuantity = 0
      state.totalPrice = 0
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer