import { createSelector } from '@reduxjs/toolkit'
export const selectItems=s=>s.cart.items
export const selectCoupon=s=>s.cart.coupon
export const selectCartTotals=createSelector([selectItems,selectCoupon],(items,coupon)=>{
 const subtotal=items.reduce((n,i)=>n+i.price*i.qty,0)
 const discount=coupon==='SAVE10'?subtotal*.1:0
 const gst=(subtotal-discount)*.18
 return {subtotal,discount,gst,total:subtotal-discount+gst}
})
