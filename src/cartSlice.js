import { createSlice } from '@reduxjs/toolkit'
const saved=JSON.parse(localStorage.getItem('redux-cart')||'[]')
const slice=createSlice({name:'cart',initialState:{items:saved,coupon:'',authenticated:false,orders:JSON.parse(localStorage.getItem('redux-orders')||'[]')},reducers:{
 add:(s,a)=>{const x=s.items.find(i=>i.id===a.payload.id);x?x.qty++:s.items.push({...a.payload,qty:1})},
 remove:(s,a)=>{s.items=s.items.filter(i=>i.id!==a.payload)},
 setCoupon:(s,a)=>{s.coupon=a.payload},
 login:s=>{s.authenticated=true},
 checkout:(s,a)=>{s.orders.unshift({id:Date.now(),date:new Date().toISOString().slice(0,10),total:a.payload,items:s.items});s.items=[]}
}})
export const {add,remove,setCoupon,login,checkout}=slice.actions
export default slice.reducer
