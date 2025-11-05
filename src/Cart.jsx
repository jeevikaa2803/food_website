import React from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'
const Cart = ({cartItems}) => {
  let total = 0
  const cartWithTotal = cartItems.map((item) =>{
    total += item.price
    return item
  })
  return (
    <div className='cart-container'>
      <h2>YOUR CART</h2>
      <Link to="/menu" className='back-link'>BACK TO MENU</Link>
      {cartWithTotal.length === 0 ? (
        <p>No items in cart.</p>
      ):(
        <div className='cart-list'>
          {cartWithTotal.map((item, index)=>(
            <div key={index} className='cart-item'>
              <img src={item.image} alt={item.name} className='cart-img' />
              <div className='cart-info'>
              <span>{item.name}</span><br/>
              <span>₹{item.price}</span>
              </div>
        </div>
          ))} 
       </div>
      
      )}
      <h3 className='cart-total'>Total: ₹{total}</h3>
      
    </div>
  )
}

export default Cart
