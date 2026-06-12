import { createSlice } from '@reduxjs/toolkit';
const basketSlice = createSlice({
  name: 'basket',
  initialState: {
    items: JSON.parse(localStorage.getItem('basket') || '[]'),
  },
  reducers: {
    addToBasket: (state, action) => {
      const newItem = action.payload;
      const exist = state.items.find(i => i.id === newItem.id && i.selectedSize === newItem.selectedSize);
      if (exist) {
        exist.quantity += 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }
      localStorage.setItem('basket', JSON.stringify(state.items));
    },
    removeFromBasket: (state, action) => {
      state.items = state.items.filter(item => 
        !(item.id === action.payload.id && item.selectedSize === action.payload.selectedSize)
      );
      localStorage.setItem('basket', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { id, selectedSize, quantity } = action.payload;
      const item = state.items.find(i => i.id === id && i.selectedSize === selectedSize);
      if (item) {
        item.quantity = quantity;
        if (quantity <= 0) {
          state.items = state.items.filter(i => !(i.id === id && i.selectedSize === selectedSize));
        }
      }
      localStorage.setItem('basket', JSON.stringify(state.items));
    },
    clearBasket: (state) => {
      state.items = [];
      localStorage.removeItem('basket');
    }
  }
});
export const selectBasketItems = (state) => state.basket.items;
export const selectBasketTotalItems = (state) => 
  state.basket.items.reduce((total, item) => total + item.quantity, 0);

export const selectBasketTotalPrice = (state) => 
  state.basket.items.reduce((total, item) => total + (item.price || 5.50) * item.quantity, 0);

export const selectIsBasketEmpty = (state) => state.basket.items.length === 0;

export const { addToBasket, removeFromBasket, updateQuantity, clearBasket } = basketSlice.actions;
export default basketSlice.reducer;