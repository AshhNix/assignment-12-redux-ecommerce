import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit'

const fallback=[
 {id:1,title:'Classic Sneakers',price:89,category:'Footwear',description:'Comfort-first everyday sneakers.',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'},
 {id:2,title:'Canvas Backpack',price:64,category:'Accessories',description:'Durable carry-all for work and travel.',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'},
 {id:3,title:'Minimal Watch',price:129,category:'Accessories',description:'A timeless steel watch with a clean face.',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'},
 {id:4,title:'Wireless Headphones',price:149,category:'Electronics',description:'Immersive sound with long battery life.',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'},
]
export const fetchProducts=createAsyncThunk('products/fetch',async()=>{try{const r=await fetch('https://fakestoreapi.com/products',{signal:AbortSignal.timeout(2500)});if(!r.ok)throw new Error();return await r.json()}catch{return fallback}})
const adapter=createEntityAdapter()
const slice=createSlice({name:'products',initialState:adapter.getInitialState({status:'idle'}),reducers:{},extraReducers:b=>b.addCase(fetchProducts.pending,s=>{s.status='loading'}).addCase(fetchProducts.fulfilled,(s,a)=>{adapter.setAll(s,a.payload);s.status='succeeded'}).addCase(fetchProducts.rejected,s=>{s.status='failed'})})
export const productsSelectors=adapter.getSelectors(s=>s.products)
export default slice.reducer
