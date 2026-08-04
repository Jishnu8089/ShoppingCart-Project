import { Link } from 'react-router-dom'
import { addToCart } from "../features/cart/cartSlice"
import { useDispatch } from 'react-redux'


function ProductCard({ product, onAddToCart }) {
  const dispatch=useDispatch()
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-card-body">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">${product.price.toFixed(2)}</p>

        <div className="product-actions">
          <Link to={`/products/${product.id}`} className="secondary-button">
            Details
          </Link>
          <button type="button" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
          <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
