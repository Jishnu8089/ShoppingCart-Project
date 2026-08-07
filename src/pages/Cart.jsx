import React from 'react'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem.jsx'
import { useSelector, useDispatch } from "react-redux"

function Cart({ cart , totalItems , totalPrice ,onDecrease , onIncrease , onRemove}) {
  console.log(cart);
  
    {
      return (
        <section className="empty-state">
          <h1>Your cart is empty</h1>
          <p>Add a few products and they will appear here with quantity controls.</p>
          <Link to="/products" className="hero-button">
            Browse Products
          </Link>
        </section>
      )
    }


      
        
  


  return (
    
    <section className="cart-page">
      <div className="section-heading">
        <p className="eyebrow">Shopping Cart</p>
        <h1>Your Items</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <strong>{totalItems}</strong>
          </div>
          <div className="summary-row">
            <span>Total Price</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button type="button" className="checkout-button">
            Checkout
          </button>
        </aside>
      </div>
    </section>
  )
}



      
    


export default Cart 