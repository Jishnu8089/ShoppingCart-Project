import React from "react"
import { useSelector, useDispatch } from "react-redux"
import { addToCart } from "./cartSlice"

const ProductList = ({ products }) => {

  const dispatch = useDispatch()

  
  const cartItems = useSelector((state) => state.cart.cartItems)

 
  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
  };

  return (
    <div className="product-list">
      <h2>Products ({cartItems.length} items in cart)</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <span>{product.name}</span>
            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProductList