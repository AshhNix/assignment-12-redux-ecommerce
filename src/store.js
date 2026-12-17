import { configureStore } from '@reduxjs/toolkit'
import products from './productsSlice'
import cart from './cartSlice'
const persistence=()=>next=>action=>{const result=next(action);const state=store.getState();localStorage.setItem('redux-cart',JSON.stringify(state.cart.items));localStorage.setItem('redux-orders',JSON.stringify(state.cart.orders));return result}
export const store=configureStore({reducer:{products,cart},middleware:g=>g().concat(persistence)})
