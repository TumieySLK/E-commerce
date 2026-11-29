import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// save the cart to localStorage every time it changes
store.subscribe(function () {
  localStorage.setItem('happyJewelsCart', JSON.stringify(store.getState().cart.items));
});

export default store;