import { useEffect, useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { BrowserRouter,Link,Navigate,Route,Routes,useNavigate } from 'react-router-dom'
import { fetchProducts,productsSelectors } from './productsSlice'
import { add,remove,setCoupon,login,checkout } from './cartSlice'
import { selectCartTotals } from './selectors'
import './App.css'

function Shell(){
 const dispatch=useDispatch(),products=useSelector(productsSelectors.selectAll),status=useSelector(s=>s.products.status),cart=useSelector(s=>s.cart.items),orders=useSelector(s=>s.cart.orders),totals=useSelector(selectCartTotals),[coupon,setCouponInput]=useState('')
 useEffect(()=>{if(status==='idle')dispatch(fetchProducts())},[dispatch,status])
 return <main><header><Link to="/">NOVA SHOP</Link><nav><Link to="/">Store</Link><Link to="/checkout">Checkout ({cart.reduce((n,x)=>n+x.qty,0)})</Link><Link to="/orders">Orders</Link></nav></header><Routes><Route path="/" element={<section className="products">{products.map(p=><article key={p.id}><img src={p.image} alt={p.title}/><small>{p.category}</small><h2>{p.title}</h2><p>{p.description}</p><div><strong>${p.price}</strong><button onClick={()=>dispatch(add(p))}>Add to cart</button></div></article>)}</section>}/><Route path="/checkout" element={<Protected><section className="checkout"><div><h1>Your cart</h1>{cart.map(i=><article key={i.id}><span>{i.title} × {i.qty}</span><button onClick={()=>dispatch(remove(i.id))}>Remove</button></article>)}</div><aside><h2>Order summary</h2><p>Subtotal <b>${totals.subtotal.toFixed(2)}</b></p><p>Coupon discount <b>-${totals.discount.toFixed(2)}</b></p><p>GST (18%) <b>${totals.gst.toFixed(2)}</b></p><h3>Total ${totals.total.toFixed(2)}</h3><div className="coupon"><input placeholder="Coupon: SAVE10" value={coupon} onChange={e=>setCouponInput(e.target.value)}/><button onClick={()=>dispatch(setCoupon(coupon))}>Apply</button></div><button className="pay" onClick={()=>dispatch(checkout(totals.total))}>Place order</button></aside></section></Protected>}/><Route path="/orders" element={<section className="orders"><h1>Order history</h1>{orders.map(o=><article key={o.id}><b>Order #{o.id}</b><span>{o.date}</span><strong>${Number(o.total).toFixed(2)}</strong></article>)}</section>}/></Routes></main>
}
function Protected({children}){const auth=useSelector(s=>s.cart.authenticated),dispatch=useDispatch();if(!auth)return <section className="login"><h1>Sign in to checkout</h1><p>This demo protects the checkout route.</p><button onClick={()=>dispatch(login())}>Continue as demo user</button></section>;return children}
function App(){return <BrowserRouter><Shell/></BrowserRouter>}
export default App
