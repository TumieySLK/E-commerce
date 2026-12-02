import { createSlice } from "@reduxjs/toolkit";

// get the saved cart from localStorage, or start with an empty one
function getSavedCart() {
  const saved = localStorage.getItem("happyJewelsCart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: getSavedCart(),
  },

  reducers: {
    // add a product, or add 1 more if it is already in the bag
    addItem: function (state, action) {
      const product = action.payload;

      const found = state.items.find(function (item) {
        return item.id === product.id;
      });

      if (found) {
        found.qty = found.qty + 1;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          variant: product.variant,
          price: product.price,
          image: product.image,
          qty: 1,
        });
      }
    },

    // take a product out of the bag
    removeItem: function (state, action) {
      state.items = state.items.filter(function (item) {
        return item.id !== action.payload;
      });
    },

    // add 1 to the quantity
    increaseQty: function (state, action) {
      const found = state.items.find(function (item) {
        return item.id === action.payload;
      });

      if (found) {
        found.qty = found.qty + 1;
      }
    },

    // take 1 away from the quantity (never below 1)
    decreaseQty: function (state, action) {
      const found = state.items.find(function (item) {
        return item.id === action.payload;
      });

      if (found && found.qty > 1) {
        found.qty = found.qty - 1;
      }
    },

    // empty the bag
    clearCart: function (state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } =
  cartSlice.actions;

// selectors: they work out the values from the cart
export function selectCartItems(state) {
  return state.cart.items;
}

export function selectCartTotalQty(state) {
  let total = 0;
  state.cart.items.forEach(function (item) {
    total = total + item.qty;
  });
  return total;
}

export function selectCartTotalPrice(state) {
  let total = 0;
  state.cart.items.forEach(function (item) {
    total = total + item.price * item.qty;
  });
  return total;
}

export default cartSlice.reducer;
