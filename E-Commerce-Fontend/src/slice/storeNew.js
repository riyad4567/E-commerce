// store.js
import { configureStore } from '@reduxjs/toolkit';


import cartReducer from './CartSlice';
import productReducer from './ProductSlice'
import authReducer from './AuthSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer
  }
});

export default store;